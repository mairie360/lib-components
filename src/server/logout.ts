import { NextRequest, NextResponse } from 'next/server.js';
import { publicOrigin } from './config';
import { accessCookieMaxAge, clearSessionCookies, validSessionToken, type SessionCookieOptions } from './session';
import { forgetUserSession, rejectSessionMutation, renewUserSession, sessionPaths, sessionUpstream, type SessionServerConfig } from './refresh';

/** Only the published Keycloak end-session URL may leave the trusted instance. */
export function sessionLogoutUrl(value: unknown, domain: string | undefined, allowedOrigins: readonly string[]): string | undefined {
  if (typeof value !== 'string' || /[\x00-\x20\x7f\\]/.test(value)) return undefined;
  try {
    const url = new URL(value), host = domain?.trim().replace(/^\./, '').toLowerCase();
    if (url.protocol !== 'https:' || url.username || url.password || url.hash ||
      !/^\/realms\/[^/]+\/protocol\/openid-connect\/logout$/.test(url.pathname) || !url.searchParams.get('client_id')) return undefined;
    if (!host || (url.hostname !== host && !url.hostname.endsWith('.' + host))) return undefined;
    if ([...url.searchParams.keys()].some(key => !['client_id', 'post_logout_redirect_uri'].includes(key) || url.searchParams.getAll(key).length !== 1)) return undefined;
    const redirect = url.searchParams.get('post_logout_redirect_uri');
    if (redirect && (!publicOrigin(redirect) || !allowedOrigins.some(origin => publicOrigin(origin) === publicOrigin(redirect)))) return undefined;
    return url.href;
  } catch { return undefined; }
}

/** A sign-out the server could not confirm: the cookies are cleared all the same, `session_revoked: false`. */
function failedLogout(message: string, status: number, options: SessionCookieOptions): NextResponse {
  const response = NextResponse.json({ message, session_revoked: false }, { status, headers: { 'Cache-Control': 'no-store' } });
  clearSessionCookies(response, options);
  return response;
}

/** Revocation upstream, then cookie expiry whatever its outcome; a GET never invokes this handler. */
export function createSessionLogoutHandler(config: SessionServerConfig) {
  return async function POST(request: NextRequest): Promise<NextResponse> {
    const rejected = rejectSessionMutation(request, config.allowedOrigins());
    if (rejected) return rejected;
    const { base, authApi } = sessionUpstream(config), options = config.cookieOptions();
    if (!base || (options.secure && !options.domain?.trim())) return failedLogout('La déconnexion est temporairement indisponible.', 503, options);
    let access = request.cookies.get('accessToken')?.value, refresh = request.cookies.get('refreshToken')?.value;
    const originalRefresh = refresh;
    // A failed sign-out still ends the session in this browser: on a shared town-hall computer the next agent
    // must never inherit it. The answer says the server revocation was not confirmed.
    const failure = (message: string, status: number) => failedLogout(message, status, options);
    if (authApi) return logoutFromAuthApi(request, config, base, refresh);
    // A refresh cookie can outlive the access JWT. Renew at the same owner before
    // revocation instead of claiming that an expired bearer closed the session.
    if ((!validSessionToken(access) || accessCookieMaxAge(access) <= 0) && validSessionToken(refresh)) {
      const renewed = await renewUserSession(request, config);
      if ('session' in renewed) {
        access = renewed.session.accessToken; refresh = renewed.session.refreshToken;
      }
    }
    try {
      const upstream = await fetch(base + '/auth/logout', {
        method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...config.trustedHeaders?.(request), ...(validSessionToken(access) ? { Authorization: `Bearer ${access}` } : {}) },
        body: JSON.stringify(validSessionToken(refresh) ? { refresh_token: refresh } : {}), cache: 'no-store', redirect: 'manual', signal: AbortSignal.timeout(10_000),
      });
      if (upstream.status !== 200) return failure('La déconnexion n’a pas abouti. Veuillez réessayer.', upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502);
      const body: unknown = await upstream.json();
      if (typeof body !== 'object' || body === null || !('message' in body) || typeof body.message !== 'string' || ('session_revoked' in body && typeof body.session_revoked !== 'boolean')) {
        return failure('La déconnexion n’a pas pu être confirmée.', 502);
      }
      const logoutUrl = 'logout_url' in body ? sessionLogoutUrl(body.logout_url, options.domain, config.allowedOrigins()) : undefined;
      if ('logout_url' in body && !logoutUrl) return failure('La fermeture de la connexion unique est indisponible.', 502);
      forgetUserSession(base, originalRefresh);
      forgetUserSession(base, refresh);
      // The earlier published User0.5 response contains only message. It proves
      // local expiry, never Core revocation; keep that distinction explicit.
      const revoked = 'session_revoked' in body && body.session_revoked === true;
      const response = NextResponse.json({ message: revoked ? 'Session fermée.' : 'La fermeture de la session serveur n’a pas pu être confirmée.', session_revoked: revoked, ...(logoutUrl ? { logout_url: logoutUrl } : {}) }, { headers: { 'Cache-Control': 'no-store' } });
      clearSessionCookies(response, options);
      return response;
    } catch { return failure('La déconnexion est temporairement indisponible.', 502); }
  };
}

/**
 * The authentication API ends a session by its refresh token alone (`204`), whether or not the access JWT
 * expired: no renewal comes first. Without a refresh token nothing can be revoked upstream, and the answer
 * says so while the cookies are cleared; a refused or unanswered revocation clears them too.
 */
async function logoutFromAuthApi(request: NextRequest, config: SessionServerConfig, base: string, refresh: string | undefined): Promise<NextResponse> {
  const options = config.cookieOptions();
  const answer = (message: string, status: number) => failedLogout(message, status, options);
  let revoked = false;
  if (validSessionToken(refresh)) {
    try {
      const upstream = await fetch(base + sessionPaths(config).logout, {
        method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...config.trustedHeaders?.(request) },
        body: JSON.stringify({ refresh_token: refresh }), cache: 'no-store', redirect: 'manual', signal: AbortSignal.timeout(10_000),
      });
      if (upstream.status !== 204) return answer('La déconnexion n’a pas abouti. Veuillez réessayer.', upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502);
      revoked = true;
    } catch { return answer('La déconnexion est temporairement indisponible.', 502); }
    forgetUserSession(base, refresh);
  }
  const response = NextResponse.json({ message: revoked ? 'Session fermée.' : 'La fermeture de la session serveur n’a pas pu être confirmée.', session_revoked: revoked }, { headers: { 'Cache-Control': 'no-store' } });
  clearSessionCookies(response, options);
  return response;
}
