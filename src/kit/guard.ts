import { NextRequest, NextResponse } from 'next/server.js';
import { hasSessionPublicKey, verifySessionJwt } from './session-jwt';
import { buildContentSecurityPolicy, buildReportingEndpoints, createNonce, DEFAULT_CSP_REPORT_PATH, defaultSecureCookies, NONCE_REQUEST_HEADER, publicOrigin, publicFrontHref, sessionCookieNames, type ContentSecurityPolicyOptions } from './shared';

export type AuthGuardConfig = {
  paths: Record<string, Record<string, unknown>>;
  frontUrl: () => string;
  loginUrl: () => string;
  profileUrl?: () => string | undefined;
  /**
   * `JWT_PUBLIC_KEY` of the authentication service (Ed25519 PEM, several blocks during a rotation). The access cookie
   * counts as a session only once its signature, issuer, audience and expiry check out against it; without a usable key
   * every page answers 503 rather than trusting unverified claims.
   */
  publicKey: () => string | undefined;
  /** HTTPS session cookies (`__Host-accessToken`); production by default, like the session handlers. */
  secureCookies?: () => boolean;
  /** Extra sources of the page's policy, read at each request (an unset environment variable is ignored). */
  contentSecurityPolicy?: () => ContentSecurityPolicyOptions;
  /** Same-origin path receiving the CSP violation reports (`/api/csp-report` by default, `false` for none). */
  cspReportPath?: ContentSecurityPolicyOptions['reportPath'];
};
export function isContractDataPath(pathname: string, paths: AuthGuardConfig['paths']): boolean {
  const segments = pathname.split('/').filter(Boolean);
  return Object.keys(paths).some(template => {
    const parts = template.split('/').filter(Boolean);
    return parts.length === segments.length && parts.every((part,index) => /^\{[^}]+\}$/.test(part) || part === segments[index]);
  });
}
export function withContentSecurityPolicy(request: NextRequest, options: ContentSecurityPolicyOptions = {}): NextResponse {
  const { reportPath = DEFAULT_CSP_REPORT_PATH } = options;
  const nonce = createNonce();
  const policy = buildContentSecurityPolicy(nonce, process.env.NODE_ENV === 'development', { ...options, reportPath });
  const headers = new Headers(request.headers);
  headers.set(NONCE_REQUEST_HEADER, nonce); headers.set('Content-Security-Policy', policy);
  const response = NextResponse.next({request:{headers}});
  response.headers.set('Content-Security-Policy', policy);
  // The endpoint the policy's report-to names (Reporting API).
  if (reportPath) response.headers.set('Reporting-Endpoints', buildReportingEndpoints(reportPath));
  return response;
}
export type PublicPageGuardConfig = {
  /**
   * Pages whose address can carry a one-time secret (a password reset token): their answer is never cached and
   * never sent as a referrer.
   */
  privatePaths?: readonly string[];
};
/**
 * Middleware of a public front (Login, MAIR-1246): no authentication gate, only the per-request nonce
 * Content-Security-Policy of `withContentSecurityPolicy`, plus `Referrer-Policy: no-referrer` and
 * `Cache-Control: no-store` on the `privatePaths`.
 */
export function createPublicPageGuard(config: PublicPageGuardConfig = {}) {
  const privatePaths = new Set(config.privatePaths ?? []);
  return (request: NextRequest): NextResponse => {
    const response = withContentSecurityPolicy(request);
    if (privatePaths.has(request.nextUrl.pathname)) {
      response.headers.set('Referrer-Policy', 'no-referrer');
      response.headers.set('Cache-Control', 'no-store');
    }
    return response;
  };
}
export function createAuthGuard(config: AuthGuardConfig) {
  return async (request: NextRequest): Promise<NextResponse> => {
    const pathname = request.nextUrl.pathname;
    if (['/openapi.json','/swagger.json'].includes(pathname)) return NextResponse.json({error:{message:'Route inconnue.'}},{status:404,headers:{'Cache-Control':'no-store'}});
    const accessCookie = sessionCookieNames((config.secureCookies ?? defaultSecureCookies)()).access;
    const publicKey = config.publicKey();
    if (!(await hasSessionPublicKey(publicKey))) return new NextResponse('Connexion temporairement indisponible.',{status:503,headers:{'Cache-Control':'no-store'}});
    // A forged cookie with a future `exp` is no session: it is treated like an expired one.
    if (!(await verifySessionJwt(request.cookies.get(accessCookie)?.value, publicKey))) {
      if (isContractDataPath(pathname, config.paths) || !['GET','HEAD'].includes(request.method)) {
        return NextResponse.json({error:{message:'Votre session a expiré. Veuillez vous reconnecter.'}},{status:401,headers:{'Cache-Control':'no-store','X-Mairie360-Login-Required':'true'}});
      }
      const own = publicOrigin(config.frontUrl());
      if (!own) return new NextResponse('Connexion temporairement indisponible.',{status:503,headers:{'Cache-Control':'no-store'}});
      const resume = new URL('/api/auth/resume',own);
      resume.searchParams.set('next',pathname+request.nextUrl.search);
      const response = NextResponse.redirect(resume);response.headers.set('Cache-Control','no-store');return response;
    }
    if ((pathname === '/profile' || pathname.startsWith('/profile/')) && config.profileUrl) {
      let profile: string | undefined;
      try { profile = config.profileUrl(); } catch { /* Invalid public configuration fails closed. */ }
      const destination = publicFrontHref(profile);
      const response = destination ? NextResponse.redirect(destination) : new NextResponse('Paramètres indisponibles.',{status:503});
      response.headers.set('Cache-Control','no-store');
      return response;
    }
    let options: ContentSecurityPolicyOptions = {};
    try { options = config.contentSecurityPolicy?.() ?? {}; } catch { /* An invalid configuration keeps the strict policy. */ }
    return withContentSecurityPolicy(request, { ...options, reportPath: config.cspReportPath ?? options.reportPath });
  };
}
export { hasSessionPublicKey, SESSION_JWT_AUDIENCE, SESSION_JWT_ISSUER, verifySessionJwt } from './session-jwt';
