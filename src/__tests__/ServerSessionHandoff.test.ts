/** @jest-environment node */
// MAIR-1287: host-only session cookies, so Login hands the session over to the business front with a one-time code.
import { NextRequest } from 'next/server';
import { createSessionHandoffHandler, requestSessionHandoff, sessionHandoffUrl } from '../server/handoff';
import type { SessionServerConfig } from '../server/refresh';

let sequence = 0;
const jwt = (seconds = 600) => 'header.' + Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + seconds, sid: ++sequence })).toString('base64url') + '.signature';
const code = () => 'q1Hn4k8b3C0w9yYb0w3Jt3l1eZ0bQm2r2eY6S7u' + String(++sequence).padStart(4, '0');
const front = 'https://mairie360.dev.test', login = 'https://login.dev.test', bff = 'http://bff.test', auth = 'http://auth.test';
const session = (extra: Partial<SessionServerConfig> = {}): SessionServerConfig => ({
  sessionBffUrl: () => bff, cookieOptions: () => ({ secure: true, domain: '.dev.test' }), allowedOrigins: () => [front],
  trustedHeaders: () => ({ 'X-Forwarded-For': '203.0.113.7' }), ...extra,
});
const handler = (extra: Partial<SessionServerConfig> = {}) => createSessionHandoffHandler({ frontUrl: () => front, loginUrl: () => login, session: session(extra) });
const visit = (query: string, site: string | null = 'same-site') =>
  new NextRequest(front + '/api/auth/handoff' + query, { headers: { 'User-Agent': 'Firefox on Linux', ...(site ? { 'Sec-Fetch-Site': site } : {}) } });
const exchanged = (access: string, refresh: string) => Response.json({ refresh_token: refresh }, { headers: { Authorization: `Bearer ${access}` } });

afterEach(() => jest.restoreAllMocks());

describe('MAIR-1287 session handoff to the business front', () => {
  it('exchanges the code at the BFF, sets host-only cookies and goes back to the page, with the real client and device', async () => {
    const access = jwt(), given = code();
    const mocked = jest.spyOn(global, 'fetch').mockImplementation(async (input, init) => {
      expect(String(input)).toBe(bff + '/auth/exchange');
      expect(JSON.parse(String(init?.body))).toEqual({ code: given });
      const headers = new Headers(init?.headers);
      expect(headers.get('user-agent')).toBe('Firefox on Linux');
      expect(headers.get('x-forwarded-for')).toBe('203.0.113.7');
      return exchanged(access, 'rotated-refresh');
    });
    const response = await handler()(visit(`?code=${given}&next=%2Fprojets%3Fpage%3D2`));
    expect(response.status).toBe(303);
    expect(response.headers.get('location')).toBe(front + '/projets?page=2');
    expect(response.headers.get('referrer-policy')).toBe('no-referrer');
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(response.cookies.get('__Host-accessToken')).toMatchObject({ value: access, path: '/', secure: true, httpOnly: true });
    expect(response.cookies.get('__Secure-refreshToken')).toMatchObject({ value: 'rotated-refresh', path: '/api', secure: true });
    expect(response.cookies.get('__Host-accessToken')?.domain).toBeUndefined();
    expect(mocked).toHaveBeenCalledTimes(1);
  });

  it('exchanges at the authentication API itself when it is the configured upstream, and defaults to the home page', async () => {
    const mocked = jest.spyOn(global, 'fetch').mockImplementation(async input => {
      expect(String(input)).toBe(auth + '/api/v1/auth/session/exchange');
      return exchanged(jwt(), 'rotated');
    });
    const response = await handler({ authApiUrl: () => auth })(visit(`?code=${code()}`));
    expect(response.headers.get('location')).toBe(front + '/');
    expect(mocked).toHaveBeenCalledTimes(1);
  });

  it('sends a spent or expired code back to Login with the page to come back to', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue(new Response('Unknown, expired or already used code.', { status: 401 }));
    const response = await handler()(visit(`?code=${code()}&next=%2Fcalendrier`));
    expect(response.status).toBe(303);
    const target = new URL(response.headers.get('location')!);
    expect(target.origin).toBe(login);
    expect(target.searchParams.get('redirect')).toBe(front + '/calendrier');
    expect(response.headers.getSetCookie()).toEqual([]);
  });

  it('refuses a link that does not come from a sibling front, a foreign or internal next, and a malformed code, before any call', async () => {
    const mocked = jest.spyOn(global, 'fetch');
    const statuses = async (queries: string[], site?: string | null) => (await Promise.all(queries.map(query => handler()(visit(query, site))))).map(response => response.status);
    for (const site of [null, 'none', 'cross-site', 'same-origin']) expect(await statuses([`?code=${code()}`], site)).toEqual([403]); // eslint-disable-line no-await-in-loop -- one site per case
    expect(await statuses(['https%3A%2F%2Fevil.test%2F', '%2F%2Fevil.test', '%2Fapi%2Fbff%2Fme', '%2F_next%2Fstatic'].map(next => `?code=${code()}&next=${next}`))).toEqual([400, 400, 400, 400]);
    expect(await statuses(['', 'short', 'a'.repeat(513), 'has%20space', 'semi%3Bcolon'].map(bad => `?code=${bad}`))).toEqual([400, 400, 400, 400, 400]);
    expect(mocked).not.toHaveBeenCalled();
  });

  it('answers the upstream limit and outages without cookies nor a redirect loop', async () => {
    const mocked = jest.spyOn(global, 'fetch')
      .mockResolvedValueOnce(new Response('Too many requests', { status: 429, headers: { 'Retry-After': '30' } }))
      .mockResolvedValueOnce(new Response('down', { status: 503 }))
      .mockResolvedValueOnce(Response.json({ refresh_token: 'no-jwt' }))
      .mockRejectedValueOnce(new TypeError('network'));
    const limited = await handler()(visit(`?code=${code()}`));
    expect(limited.status).toBe(429); expect(limited.headers.get('retry-after')).toBe('30');
    // Sequential on purpose: each call takes the next mocked upstream answer.
    for (const status of [503, 502, 503]) {
      const response = await handler()(visit(`?code=${code()}`)); // eslint-disable-line no-await-in-loop
      expect(response.status).toBe(status); expect(response.headers.getSetCookie()).toEqual([]); expect(response.headers.get('location')).toBeNull();
    }
    expect(mocked).toHaveBeenCalledTimes(4);
    expect((await handler({ sessionBffUrl: () => '' })(visit(`?code=${code()}`))).status).toBe(503);
  });

  it('lets Login trade its refresh token for a code and build the link to the business front', async () => {
    const given = code();
    const request = new NextRequest(login + '/api/auth/login', { method: 'POST', headers: { 'User-Agent': 'Firefox on Linux' } });
    jest.spyOn(global, 'fetch').mockImplementationOnce(async (input, init) => {
      expect(String(input)).toBe(auth + '/api/v1/auth/session/handoff');
      expect(JSON.parse(String(init?.body))).toEqual({ refresh_token: 'login-refresh' });
      expect(new Headers(init?.headers).get('x-forwarded-for')).toBe('203.0.113.7');
      return Response.json({ code: given, expires_in: 60 }, { status: 201 });
    }).mockResolvedValueOnce(new Response('superseded', { status: 409 })).mockResolvedValueOnce(Response.json({ code: 'x' }, { status: 201 }));
    const config = session({ authApiUrl: () => auth });
    expect(await requestSessionHandoff(request, config, 'login-refresh')).toEqual({ code: given });
    expect(await requestSessionHandoff(request, config, 'login-refresh')).toEqual({ status: 409 });
    expect(await requestSessionHandoff(request, config, 'login-refresh')).toEqual({ status: 502 });
    expect(await requestSessionHandoff(request, config, 'bad token')).toEqual({ status: 401 });
    const link = new URL(sessionHandoffUrl(front, given, '/projets?page=2')!);
    expect(link.origin + link.pathname).toBe(front + '/api/auth/handoff');
    expect(link.searchParams.get('code')).toBe(given);
    expect(link.searchParams.get('next')).toBe('/projets?page=2');
    expect(sessionHandoffUrl(front, given, 'https://evil.test/')).toBeUndefined();
    expect(sessionHandoffUrl(front, 'short', '/')).toBeUndefined();
    expect(sessionHandoffUrl('not a url', given, '/')).toBeUndefined();
  });
});
