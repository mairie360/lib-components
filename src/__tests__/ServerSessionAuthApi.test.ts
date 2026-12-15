/** @jest-environment node */
// MAIR-1238: the Login front calls the authentication API without a BFF. With `authApiUrl` the session
// owner renews through `POST /api/v1/sessions/refresh` (JWT in the `Authorization` header, rotated refresh
// token in the body) and signs out through `POST /api/v1/auth/logout` (`204`); the browser sees the same
// cookies and the same refusals as with BFF User.
import { NextRequest } from 'next/server.js';
import { createSessionLogoutHandler } from '../server/logout';
import { createSessionRefreshHandler, sessionUpstream, type SessionServerConfig } from '../server/refresh';

let sequence = 0;
const jwt = (seconds = 600) => 'header.' + Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + seconds, sid: ++sequence })).toString('base64url') + '.signature';
const refresh = () => 'auth-api-refresh-' + ++sequence;
const origin = 'https://login.dev.test';
const config = (extra: Partial<SessionServerConfig> = {}): SessionServerConfig => ({
  authApiUrl: () => 'http://auth.test', cookieOptions: () => ({ secure: true, domain: '.dev.test' }), allowedOrigins: () => [origin, 'https://projects.dev.test'], ...extra,
});
function request(token: string | undefined, path: string, extra: Record<string, string> = {}) {
  return new NextRequest(origin + path, {
    method: 'POST', body: '{}',
    headers: { Origin: origin, 'Sec-Fetch-Site': 'same-origin', 'Content-Type': 'application/json', ...(token ? { Cookie: `refreshToken=${token}` } : {}), ...extra },
  });
}
/** What the authentication API answers a renewal: `RefreshResponseView` and the JWT in `Authorization`. */
const renewed = (access: string, rotated: string) => Response.json({ refresh_token: rotated }, { headers: { Authorization: `Bearer ${access}` } });
afterEach(() => jest.restoreAllMocks());

describe('MAIR-1238 session renewal through the authentication API', () => {
  it('uses the authentication API as the upstream as soon as it is configured', () => {
    expect(sessionUpstream(config({ userBffUrl: () => 'http://user.test' }))).toEqual({ base: 'http://auth.test', authApi: true });
    expect(sessionUpstream({ ...config(), authApiUrl: undefined, userBffUrl: () => 'http://user.test/' })).toEqual({ base: 'http://user.test', authApi: false });
    expect(sessionUpstream({ ...config(), authApiUrl: undefined })).toEqual({ base: '', authApi: false });
  });
  it('sends the refresh token to /api/v1/sessions/refresh and sets the same shared cookies', async () => {
    const token = refresh(), access = jwt(), rotated = refresh();
    const mocked = jest.spyOn(global, 'fetch').mockImplementation(async (input, init) => {
      expect(String(input)).toBe('http://auth.test/api/v1/sessions/refresh');
      expect(init?.method).toBe('POST');
      expect(JSON.parse(String(init?.body))).toEqual({ refresh_token: token });
      const headers = new Headers(init?.headers);
      expect(headers.get('user-agent')).toBe('Firefox on Linux');
      expect(headers.get('x-forwarded-for')).toBe('203.0.113.7');
      expect(headers.get('cookie')).toBeNull();
      return renewed(access, rotated);
    });
    const handler = createSessionRefreshHandler(config({ trustedHeaders: () => ({ 'x-forwarded-for': '203.0.113.7' }) }));
    const response = await handler(request(token, '/api/auth/refresh', { 'User-Agent': 'Firefox on Linux' }));
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(response.cookies.get('accessToken')).toMatchObject({ value: access, httpOnly: true, secure: true, sameSite: 'strict', path: '/', domain: '.dev.test' });
    expect(response.cookies.get('refreshToken')).toMatchObject({ value: rotated, httpOnly: true, secure: true, sameSite: 'strict', path: '/api', domain: '.dev.test' });
    expect(response.cookies.get('refreshToken')?.maxAge).toBe(30 * 24 * 60 * 60);
    expect(JSON.stringify(await response.json())).not.toContain(rotated);
    expect(mocked).toHaveBeenCalledTimes(1);
  });
  it('shares one upstream renewal between the fronts that present the same refresh token', async () => {
    const token = refresh(), access = jwt(), rotated = refresh();
    let release!: () => void;
    const gate = new Promise<void>(resolve => { release = resolve; });
    const mocked = jest.spyOn(global, 'fetch').mockImplementation(async () => { await gate; return renewed(access, rotated); });
    const handler = createSessionRefreshHandler(config());
    const pending = [handler(request(token, '/api/auth/refresh')), handler(request(token, '/api/auth/refresh'))];
    release();
    const replies = await Promise.all(pending);
    expect(replies.map(reply => reply.status)).toEqual([200, 200]);
    expect(replies.map(reply => reply.cookies.get('refreshToken')?.value)).toEqual([rotated, rotated]);
    expect(mocked).toHaveBeenCalledTimes(1);
  });
  it.each([
    ['no Authorization header', () => Response.json({ refresh_token: refresh() })],
    ['an Authorization header that is not a Bearer', () => Response.json({ refresh_token: refresh() }, { headers: { Authorization: 'Basic abc' } })],
    ['no refresh token in the body', () => Response.json({}, { headers: { Authorization: `Bearer ${jwt()}` } })],
    ['an expired JWT', () => renewed(jwt(-10), refresh())],
    ['a body that is not JSON', () => new Response('ok', { headers: { Authorization: `Bearer ${jwt()}` } })],
  ])('answers 502 without cookies on a renewal with %s', async (_name, reply) => {
    jest.spyOn(global, 'fetch').mockImplementation(async () => reply());
    const response = await createSessionRefreshHandler(config())(request(refresh(), '/api/auth/refresh'));
    expect(response.status).toBe(502);
    expect(response.headers.getSetCookie()).toEqual([]);
  });
  it('refuses a renewal that hands back the refresh token it was sent', async () => {
    const token = refresh();
    jest.spyOn(global, 'fetch').mockImplementation(async () => renewed(jwt(), token));
    const response = await createSessionRefreshHandler(config())(request(token, '/api/auth/refresh'));
    expect(response.status).toBe(502);
    expect(response.headers.getSetCookie()).toEqual([]);
  });
  it.each([[401, 'La session n’a pas pu être renouvelée.'], [409, 'La session vient d’être renouvelée par un autre onglet.'], [429, 'La session n’a pas pu être renouvelée.'], [503, 'La session n’a pas pu être renouvelée.']])(
    'relays the plain-text %s of the API as the refusal the fronts already handle', async (status, message) => {
      jest.spyOn(global, 'fetch').mockImplementation(async () => new Response('Invalid refresh token', { status, headers: { 'Content-Type': 'text/plain' } }));
      const response = await createSessionRefreshHandler(config())(request(refresh(), '/api/auth/refresh'));
      expect(response.status).toBe(status);
      expect(await response.json()).toEqual({ message });
      expect(response.headers.getSetCookie()).toEqual([]);
    });
  it('keeps the guards of the owner: origin, missing token, missing configuration, unreachable API', async () => {
    const mocked = jest.spyOn(global, 'fetch').mockRejectedValue(new TypeError('network'));
    const handler = createSessionRefreshHandler(config());
    expect((await handler(request(refresh(), '/api/auth/refresh', { Origin: 'https://foreign.test' }))).status).toBe(403);
    expect((await handler(request(undefined, '/api/auth/refresh'))).status).toBe(401);
    expect((await createSessionRefreshHandler(config({ authApiUrl: () => '' }))(request(refresh(), '/api/auth/refresh'))).status).toBe(503);
    expect((await createSessionRefreshHandler(config({ cookieOptions: () => ({ secure: true }) }))(request(refresh(), '/api/auth/refresh'))).status).toBe(503);
    expect(mocked).not.toHaveBeenCalled();
    expect((await handler(request(refresh(), '/api/auth/refresh'))).status).toBe(502);
    expect(mocked).toHaveBeenCalledTimes(1);
  });
});

describe('MAIR-1238 logout through the authentication API', () => {
  it('ends the session by its refresh token alone, even when the access JWT expired', async () => {
    const token = refresh();
    const mocked = jest.spyOn(global, 'fetch').mockImplementation(async (input, init) => {
      expect(String(input)).toBe('http://auth.test/api/v1/auth/logout');
      expect(JSON.parse(String(init?.body))).toEqual({ refresh_token: token });
      // The API takes no session JWT on this route: the expired one is neither renewed nor sent.
      expect(new Headers(init?.headers).get('authorization')).toBeNull();
      return new Response(null, { status: 204 });
    });
    const response = await createSessionLogoutHandler(config())(request(token, '/api/auth/logout', { Cookie: `accessToken=${jwt(-10)}; refreshToken=${token}` }));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ message: 'Session fermée.', session_revoked: true });
    expect(response.cookies.get('accessToken')).toMatchObject({ value: '', maxAge: 0, path: '/', domain: '.dev.test' });
    expect(response.cookies.get('refreshToken')).toMatchObject({ value: '', maxAge: 0, path: '/api', domain: '.dev.test' });
    expect(mocked).toHaveBeenCalledTimes(1);
  });
  it('clears the cookies without claiming a revocation when no refresh token is left', async () => {
    const mocked = jest.spyOn(global, 'fetch');
    const response = await createSessionLogoutHandler(config())(request(undefined, '/api/auth/logout', { Cookie: `accessToken=${jwt()}` }));
    expect(response.status).toBe(200);
    expect((await response.json()).session_revoked).toBe(false);
    expect(response.cookies.get('accessToken')?.maxAge).toBe(0);
    expect(mocked).not.toHaveBeenCalled();
  });
  it.each([['a refusal', 503, 503], ['an unexpected success body', 200, 502], ['a network failure', 0, 502]])('MAIR-1285 clears the local session on %s', async (_name, upstream, expected) => {
    jest.spyOn(global, 'fetch').mockImplementation(async () => {
      if (upstream === 0) throw new TypeError('network');
      return upstream === 200 ? Response.json({ message: 'ok' }) : new Response('Redis is unavailable', { status: upstream });
    });
    const token = refresh();
    const response = await createSessionLogoutHandler(config())(request(token, '/api/auth/logout', { Cookie: `accessToken=${jwt()}; refreshToken=${token}` }));
    expect(response.status).toBe(expected);
    expect((await response.json()).session_revoked).toBe(false);
    expect(response.cookies.get('accessToken')).toMatchObject({ value: '', maxAge: 0, path: '/' });
    expect(response.cookies.get('refreshToken')).toMatchObject({ value: '', maxAge: 0, path: '/api' });
  });
  it('a renewal still in flight cannot bring back a session that was signed out', async () => {
    const token = refresh();
    let release!: () => void;
    const gate = new Promise<void>(resolve => { release = resolve; });
    jest.spyOn(global, 'fetch').mockImplementation(async input => {
      if (String(input).endsWith('/api/v1/auth/logout')) return new Response(null, { status: 204 });
      await gate; return renewed(jwt(), refresh());
    });
    const renewal = createSessionRefreshHandler(config())(request(token, '/api/auth/refresh'));
    const logout = await createSessionLogoutHandler(config())(request(token, '/api/auth/logout', { Cookie: `accessToken=${jwt()}; refreshToken=${token}` }));
    expect(logout.status).toBe(200);
    release();
    const late = await renewal;
    expect(late.status).toBe(401);
    expect(late.headers.getSetCookie()).toEqual([]);
  });
  it('refuses a logout asked from another site and a missing configuration', async () => {
    const mocked = jest.spyOn(global, 'fetch');
    const token = refresh();
    expect((await createSessionLogoutHandler(config())(request(token, '/api/auth/logout', { Origin: 'https://foreign.test' }))).status).toBe(403);
    expect((await createSessionLogoutHandler(config({ authApiUrl: () => 'not a url' }))(request(token, '/api/auth/logout'))).status).toBe(503);
    expect(mocked).not.toHaveBeenCalled();
  });
});
