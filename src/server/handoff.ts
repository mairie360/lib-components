import { NextRequest, NextResponse } from 'next/server.js';
import { publicOrigin, serviceBase } from './config';
import { readAuthApiSession, sessionPaths, sessionUpstream, userAgentOf, type SessionServerConfig } from './refresh';
import { localDestination } from './resume';
import { setSessionCookies, validSessionToken } from './session';

/**
 * Session handoff between two fronts. The session cookies are host-only, so the cookies the Login front sets never
 * reach the business front: Login trades its refresh token for a one-time code (`requestSessionHandoff`), sends the
 * browser to the business front's `GET /api/auth/handoff?code=…&next=…` (`sessionHandoffUrl`), and that front
 * exchanges the code for a session of its own (`createSessionHandoffHandler`), then sets its own cookies.
 */

/** A handoff code: opaque, URL- and cookie-safe, bounded like the upstream bounds it. */
const handoffCode = /^[A-Za-z0-9_-]{16,512}$/;

export type SessionHandoffConfig = {
  /** Public URL of this front: the destination of `next` must be one of its document paths. */
  frontUrl: () => string;
  /** Public URL of the Login front, where a spent or expired code sends the agent. */
  loginUrl: () => string;
  /** The session this front owns: where the code is exchanged and how the cookies are set. */
  session: SessionServerConfig;
};

function failure(status: number, message: string, retryAfter?: string | null): NextResponse {
  const response = NextResponse.json({ message }, { status, headers: { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } });
  if (status === 429 && retryAfter && /^\d+$/.test(retryAfter)) response.headers.set('Retry-After', retryAfter);
  return response;
}

function redirect(destination: URL): NextResponse {
  const response = NextResponse.redirect(destination, 303);
  response.headers.set('Cache-Control', 'no-store');
  // The code is in this request's URL: never let it leak to the next page as a referrer.
  response.headers.set('Referrer-Policy', 'no-referrer');
  return response;
}

/**
 * `GET /api/auth/handoff?code=…&next=…` of the receiving front. Only a navigation coming from a sibling front of the
 * instance (`Sec-Fetch-Site: same-site`) is accepted, so a link mailed or pasted to an agent cannot sign them into
 * someone else's session. The code is spent once upstream; a spent or expired one sends the agent back to Login.
 */
export function createSessionHandoffHandler(config: SessionHandoffConfig) {
  return async function GET(request: NextRequest): Promise<NextResponse> {
    if (request.headers.get('sec-fetch-site') !== 'same-site') return failure(403, 'Cette connexion doit provenir de la page de connexion Mairie360.');
    const own = publicOrigin(config.frontUrl());
    if (!own) return failure(503, 'La connexion est temporairement indisponible.');
    const destination = localDestination(request.nextUrl.searchParams.get('next'), own);
    const code = request.nextUrl.searchParams.get('code') ?? '';
    if (!destination || !handoffCode.test(code)) return failure(400, 'Le lien de connexion est invalide.');
    const { base, authApi } = sessionUpstream(config.session);
    if (!base || !authApi) return failure(503, 'La connexion est temporairement indisponible.');
    let upstream: Response;
    try {
      upstream = await fetch(base + sessionPaths(config.session).exchange, {
        // The authentication service limits exchanges per client address: relay the browser's, and its device.
        method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...userAgentOf(request), ...config.session.trustedHeaders?.(request) },
        body: JSON.stringify({ code }), cache: 'no-store', redirect: 'manual', signal: AbortSignal.timeout(10_000),
      });
    } catch { return failure(503, 'La connexion est temporairement indisponible.'); }
    if (upstream.status === 401) {
      await upstream.body?.cancel();
      const login = publicOrigin(config.loginUrl());
      if (!login) return failure(503, 'La connexion est temporairement indisponible.');
      const target = new URL('/', login);
      target.searchParams.set('redirect', destination.href);
      return redirect(target);
    }
    if (upstream.status !== 200) {
      await upstream.body?.cancel();
      return upstream.status === 429
        ? failure(429, 'Trop de tentatives de connexion. Veuillez patienter.', upstream.headers.get('retry-after'))
        : failure(503, 'La connexion est temporairement indisponible.');
    }
    let session;
    try { session = readAuthApiSession(upstream, await upstream.json()); } catch { session = null; }
    if (!session) return failure(502, 'La connexion n’a pas pu être établie.');
    const response = redirect(destination);
    setSessionCookies(response, session, config.session.cookieOptions());
    return response;
  };
}

/**
 * Trades the refresh token the Login front holds for a one-time code (`201 { code, expires_in }`). The refresh token is
 * rotated upstream: once a code is issued the caller must drop its own session cookies.
 */
export async function requestSessionHandoff(request: NextRequest, config: SessionServerConfig, refreshToken: string): Promise<{ code: string } | { status: number }> {
  const { base, authApi } = sessionUpstream(config);
  if (!base || !authApi) return { status: 503 };
  if (!validSessionToken(refreshToken)) return { status: 401 };
  try {
    const response = await fetch(base + sessionPaths(config).handoff, {
      method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...userAgentOf(request), ...config.trustedHeaders?.(request) },
      body: JSON.stringify({ refresh_token: refreshToken }), cache: 'no-store', redirect: 'manual', signal: AbortSignal.timeout(10_000),
    });
    if (response.status !== 201) { await response.body?.cancel(); return { status: response.status >= 400 && response.status < 600 ? response.status : 502 }; }
    const body: unknown = await response.json();
    const code = typeof body === 'object' && body !== null && 'code' in body ? body.code : undefined;
    return typeof code === 'string' && handoffCode.test(code) ? { code } : { status: 502 };
  } catch { return { status: 502 }; }
}

/** URL of the receiving front's handoff route for `code`, back to its document path `next`; `undefined` if invalid. */
export function sessionHandoffUrl(frontUrl: string | undefined, code: string, next?: string | null): string | undefined {
  const own = publicOrigin(serviceBase(frontUrl));
  if (!own || !handoffCode.test(code)) return undefined;
  const destination = localDestination(next ?? null, own);
  if (!destination) return undefined;
  const url = new URL('/api/auth/handoff', own);
  url.searchParams.set('code', code);
  url.searchParams.set('next', destination.pathname + destination.search);
  return url.href;
}
