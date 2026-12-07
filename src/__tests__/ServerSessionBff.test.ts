/** @jest-environment node */
// MAIR-1267: the single front owns the session cookies and renews and ends its session through its own BFF, which
// relays the authentication API's protocol under `POST /auth/refresh` and `POST /auth/logout`. Neither the route
// handlers nor the proxy nor the resume page ask the Login front any more.
import { NextRequest } from 'next/server.js';
import { createSessionLogoutHandler } from '../server/logout';
import { proxyPublishedBffRequest } from '../server/proxy';
import { createSessionRefreshHandler, renewedSessionCookies, sessionPaths, sessionUpstream, type SessionServerConfig } from '../server/refresh';
import { createSessionResumeHandler } from '../server/resume';

let sequence = 0;
const jwt = (seconds = 600) => 'header.' + Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + seconds, sid: ++sequence })).toString('base64url') + '.signature';
const refresh = () => 'session-bff-refresh-' + ++sequence;
const front = 'https://mairie360.dev.test';
const bff = 'http://bff.test';
const session = (extra: Partial<SessionServerConfig> = {}): SessionServerConfig => ({
  sessionBffUrl: () => bff, cookieOptions: () => ({ secure: true, domain: '.dev.test' }), allowedOrigins: () => [front], ...extra,
});
const renewed = (access: string, rotated: string) => Response.json({ refresh_token: rotated }, { headers: { Authorization: `Bearer ${access}` } });
function post(path: string, cookie: string | undefined, extra: Record<string, string> = {}) {
  return new NextRequest(front + path, {
    method: 'POST', body: '{}',
    headers: { Origin: front, 'Sec-Fetch-Site': 'same-origin', 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}), ...extra },
  });
}
const paths = { '/dashboard/bootstrap': { get: {} }, '/api/items': { get: {} } };
const proxyConfig = (extra: Partial<SessionServerConfig> = {}) => ({ baseUrl: () => bff, paths, frontUrl: () => front, session: session(extra) });
afterEach(() => jest.restoreAllMocks());

describe('MAIR-1267 session owned through the single BFF', () => {
  it('relays the authentication API protocol on the BFF session paths, the authentication API keeping precedence', () => {
    expect(sessionUpstream(session({ userBffUrl: () => 'http://user.test' }))).toEqual({ base: bff, authApi: true, viaBff: true });
    expect(sessionPaths(session())).toEqual({ refresh: '/auth/refresh', logout: '/auth/logout', handoff: '/auth/handoff', exchange: '/auth/exchange' });
    expect(sessionUpstream(session({ authApiUrl: () => 'http://auth.test' }))).toEqual({ base: 'http://auth.test', authApi: true });
    expect(sessionPaths(session({ authApiUrl: () => 'http://auth.test' }))).toEqual({ refresh: '/api/v1/sessions/refresh', logout: '/api/v1/auth/logout', handoff: '/api/v1/auth/session/handoff', exchange: '/api/v1/auth/session/exchange' });
    expect(sessionPaths({ ...session(), sessionBffUrl: undefined, userBffUrl: () => 'http://user.test' })).toMatchObject({ refresh: '/auth/refresh', logout: '/auth/logout' });
  });

  it('MAIR-1287 renews at POST /auth/refresh of the BFF into host-only cookies and expires the shared ones', async () => {
    const token = refresh(), access = jwt(), rotated = refresh();
    const mocked = jest.spyOn(global, 'fetch').mockImplementation(async (input, init) => {
      expect(String(input)).toBe(bff + '/auth/refresh');
      expect(JSON.parse(String(init?.body))).toEqual({ refresh_token: token });
      const headers = new Headers(init?.headers);
      expect(headers.get('user-agent')).toBe('Firefox on Linux');
      expect(headers.get('cookie')).toBeNull();
      expect(headers.get('authorization')).toBeNull();
      return renewed(access, rotated);
    });
    const response = await createSessionRefreshHandler(session())(post('/api/auth/refresh', `__Secure-refreshToken=${token}`, { 'User-Agent': 'Firefox on Linux' }));
    expect(response.status).toBe(200);
    expect(response.cookies.get('__Host-accessToken')).toMatchObject({ value: access, path: '/', secure: true, httpOnly: true });
    expect(response.cookies.get('__Secure-refreshToken')).toMatchObject({ value: rotated, path: '/api', secure: true, httpOnly: true });
    expect(response.cookies.get('__Host-accessToken')?.domain).toBeUndefined();
    // The shared cookies the former fronts set on the parent domain are expired on the way.
    expect(response.headers.getSetCookie().filter(cookie => /^(accessToken|refreshToken)=;/.test(cookie) && /Domain=\.?dev\.test/i.test(cookie))).toHaveLength(2);
    expect(mocked).toHaveBeenCalledTimes(1);
  });

  it.each([[401, 401], [409, 409], [429, 429], [502, 502]])('answers a BFF %i as %i without cookies', async (upstream, expected) => {
    jest.spyOn(global, 'fetch').mockImplementation(async () => Response.json({ error: { message: 'no' } }, { status: upstream }));
    const response = await createSessionRefreshHandler(session())(post('/api/auth/refresh', `__Secure-refreshToken=${refresh()}`));
    expect(response.status).toBe(expected);
    expect(response.headers.getSetCookie()).toEqual([]);
  });

  it('ends the session at POST /auth/logout of the BFF and clears the cookies', async () => {
    const token = refresh();
    const mocked = jest.spyOn(global, 'fetch').mockImplementation(async (input, init) => {
      expect(String(input)).toBe(bff + '/auth/logout');
      expect(JSON.parse(String(init?.body))).toEqual({ refresh_token: token });
      return new Response(null, { status: 204 });
    });
    const response = await createSessionLogoutHandler(session())(post('/api/auth/logout', `__Host-accessToken=${jwt()}; __Secure-refreshToken=${token}`));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ message: 'Session fermée.', session_revoked: true });
    expect(response.cookies.get('__Host-accessToken')?.value).toBe('');
    expect(response.cookies.get('__Secure-refreshToken')?.value).toBe('');
    expect(mocked).toHaveBeenCalledTimes(1);
  });

  it('MAIR-1285 clears the cookies even when the BFF could not end the session', async () => {
    jest.spyOn(global, 'fetch').mockImplementation(async () => Response.json({ error: { message: 'retry' } }, { status: 502 }));
    const response = await createSessionLogoutHandler(session())(post('/api/auth/logout', `__Host-accessToken=${jwt()}; __Secure-refreshToken=${refresh()}`));
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ message: 'La déconnexion n’a pas abouti. Veuillez réessayer.', session_revoked: false });
    expect(response.cookies.get('__Host-accessToken')?.value).toBe('');
    expect(response.cookies.get('__Secure-refreshToken')?.value).toBe('');
  });

  it('renews a 401 of the proxy in process, never through Login, and replays with the new JWT', async () => {
    const token = refresh(), stale = jwt(), access = jwt(), rotated = refresh();
    const calls: string[] = [];
    jest.spyOn(global, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input), bearer = new Headers(init?.headers).get('authorization');
      calls.push(`${url} ${bearer ?? ''}`);
      if (url === bff + '/auth/refresh') return renewed(access, rotated);
      return bearer === `Bearer ${access}` ? Response.json({ items: [] }) : Response.json({ error: { message: 'expired' } }, { status: 401 });
    });
    const request = new NextRequest(front + '/api/items', { headers: { Cookie: `__Host-accessToken=${stale}; __Secure-refreshToken=${token}`, 'Sec-Fetch-Site': 'same-origin' } });
    const response = await proxyPublishedBffRequest(request, ['api', 'items'], proxyConfig());
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ items: [] });
    expect(calls).toEqual([`${bff}/api/items Bearer ${stale}`, `${bff}/auth/refresh `, `${bff}/api/items Bearer ${access}`]);
    const cookies = response.headers.getSetCookie();
    expect(cookies.some(cookie => cookie.startsWith(`__Host-accessToken=${access}`))).toBe(true);
    expect(cookies.some(cookie => cookie.startsWith(`__Secure-refreshToken=${rotated}`) && /Path=\/api/.test(cookie))).toBe(true);
  });

  it.each([
    [409, 401, 'X-Mairie360-Refresh-Superseded'],
    [401, 401, 'X-Mairie360-Login-Required'],
    [503, 503, null],
  ])('answers a refused in-process renewal (%i) as %i', async (status, expected, marker) => {
    jest.spyOn(global, 'fetch').mockImplementation(async input => String(input) === bff + '/auth/refresh'
      ? Response.json({ error: { message: 'no' } }, { status })
      : Response.json({ error: { message: 'expired' } }, { status: 401 }));
    const request = new NextRequest(front + '/api/items', { headers: { Cookie: `__Host-accessToken=${jwt()}; __Secure-refreshToken=${refresh()}` } });
    const response = await proxyPublishedBffRequest(request, ['api', 'items'], proxyConfig());
    expect(response.status).toBe(expected);
    if (marker) expect(response.headers.get(marker)).toBe('true');
    expect(response.headers.getSetCookie()).toEqual([]);
  });

  it('MAIR-1287 rotates the session of a secure deployment without any cookie domain, into host-only cookies', async () => {
    const access = jwt(), rotated = refresh();
    jest.spyOn(global, 'fetch').mockImplementation(async (input, init) => {
      if (String(input) === bff + '/auth/refresh') return renewed(access, rotated);
      return new Headers(init?.headers).get('authorization') === `Bearer ${access}` ? Response.json({ items: [] }) : Response.json({ error: { message: 'expired' } }, { status: 401 });
    });
    const hostOnly = { cookieOptions: () => ({ secure: true }) };
    const request = new NextRequest(front + '/api/items', { headers: { Cookie: `__Host-accessToken=${jwt()}; __Secure-refreshToken=${refresh()}` } });
    const response = await proxyPublishedBffRequest(request, ['api', 'items'], proxyConfig(hostOnly));
    expect(response.status).toBe(200);
    const cookies = response.headers.getSetCookie();
    expect(cookies.find(cookie => cookie.startsWith('__Host-accessToken='))).toMatch(/Path=\/;.*Secure/i);
    expect(cookies.find(cookie => cookie.startsWith('__Secure-refreshToken='))).toMatch(/Path=\/api/i);
    expect(cookies.join('\n')).not.toMatch(/Domain=/i);
  });

  it('hands back the rotated cookies when the replay is still refused', async () => {
    const access = jwt(), rotated = refresh();
    jest.spyOn(global, 'fetch').mockImplementation(async input => String(input) === bff + '/auth/refresh'
      ? renewed(access, rotated)
      : Response.json({ error: { message: 'expired' } }, { status: 401 }));
    const request = new NextRequest(front + '/api/items', { headers: { Cookie: `__Host-accessToken=${jwt()}; __Secure-refreshToken=${refresh()}` } });
    const response = await proxyPublishedBffRequest(request, ['api', 'items'], proxyConfig());
    expect(response.status).toBe(401);
    expect(response.headers.get('X-Mairie360-Login-Required')).toBe('true');
    expect(response.headers.getSetCookie().some(cookie => cookie.startsWith(`__Secure-refreshToken=${rotated}`))).toBe(true);
  });

  it('bounds the renewed cookies by the shared renewal and refuses an expired one', () => {
    const renewal = { session: { accessToken: jwt(), refreshToken: refresh(), maxAge: 600 }, expiresAt: Date.now() + 120_000 };
    const cookies = renewedSessionCookies(renewal, session())!;
    expect(cookies.find(cookie => cookie.startsWith('__Host-accessToken='))).toMatch(/Max-Age=(119|120)\b/);
    expect(renewedSessionCookies({ ...renewal, expiresAt: Date.now() - 1000 }, session())).toBeNull();
  });

  it('resumes a document through the BFF renewal and redirects back with the new cookies', async () => {
    const access = jwt(), rotated = refresh();
    const mocked = jest.spyOn(global, 'fetch').mockImplementation(async input => {
      expect(String(input)).toBe(bff + '/auth/refresh');
      return renewed(access, rotated);
    });
    const handler = createSessionResumeHandler({ frontUrl: () => front, loginUrl: () => 'https://login.dev.test', session: session() });
    const response = await handler(new NextRequest(front + '/api/auth/resume?next=%2Fprojets', { headers: { Cookie: `__Secure-refreshToken=${refresh()}` } }));
    expect(response.status).toBe(303);
    expect(response.headers.get('location')).toBe(front + '/projets');
    expect(response.headers.getSetCookie().some(cookie => cookie.startsWith(`__Host-accessToken=${access}`))).toBe(true);
    expect(mocked).toHaveBeenCalledTimes(1);
  });

  it('sends a lost session to the Login sign-in page from the resume route', async () => {
    jest.spyOn(global, 'fetch').mockImplementation(async () => Response.json({ error: { message: 'gone' } }, { status: 401 }));
    const handler = createSessionResumeHandler({ frontUrl: () => front, loginUrl: () => 'https://login.dev.test', session: session() });
    const response = await handler(new NextRequest(front + '/api/auth/resume?next=%2F', { headers: { Cookie: `__Secure-refreshToken=${refresh()}` } }));
    expect(response.status).toBe(303);
    expect(new URL(response.headers.get('location')!).origin).toBe('https://login.dev.test');
  });
});
