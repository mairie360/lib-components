import test from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import { NextRequest } from 'next/server.js';
import { SignJWT } from 'jose';
import { createAuthGuard, verifySessionJwt, withContentSecurityPolicy } from '../../dist/guard.js';

// Keys like the authentication service's: Ed25519, the public half as SPKI PEM in JWT_PUBLIC_KEY.
const pair = () => generateKeyPairSync('ed25519');
const signer = pair(), other = pair();
const publicPem = signer.publicKey.export({ type: 'spki', format: 'pem' });
const otherPem = other.publicKey.export({ type: 'spki', format: 'pem' });
const sign = ({ key = signer.privateKey, seconds = 60, alg = 'EdDSA', iss = 'mairie360-core', aud = 'mairie360', role = 'Agent' } = {}) =>
  new SignJWT({ role }).setProtectedHeader({ alg }).setSubject('2').setIssuer(iss).setAudience(aud).setExpirationTime(Math.floor(Date.now() / 1000) + seconds).sign(key);
const forged = seconds => 'e30.' + Buffer.from(JSON.stringify({ exp: Date.now() / 1000 + seconds, role: 'Admin' })).toString('base64url') + '.signature';
const base = { frontUrl: () => 'https://projects.example.test', loginUrl: () => 'https://login.example.test', publicKey: () => publicPem };
const guard = createAuthGuard({ ...base, paths: { '/projects-page': { get: {} } } });

test('missing and opaque credentials return data 401 and documents to local resume', async () => {
  for (const cookie of ['', 'accessToken=opaque']) {
    const document = await guard(new NextRequest('https://projects.example.test/?view=board', { headers: { cookie } })); // eslint-disable-line no-await-in-loop
    const target = new URL(document.headers.get('location')); assert.equal(target.origin, 'https://projects.example.test');
    assert.equal(target.pathname, '/api/auth/resume'); assert.equal(target.searchParams.get('next'), '/?view=board');
    const data = await guard(new NextRequest('https://projects.example.test/projects-page', { headers: { cookie } })); // eslint-disable-line no-await-in-loop
    assert.equal(data.status, 401); assert.equal(data.headers.get('location'), null);
  }
});
test('valid expiring JWT passes with a fresh CSP; the BFF still authorizes the data', async () => {
  const result = await guard(new NextRequest('https://projects.example.test/', { headers: { cookie: 'accessToken=' + await sign() } }));
  assert.equal(result.headers.get('x-middleware-next'), '1'); assert.match(result.headers.get('content-security-policy'), /nonce-/);
});
test('MAIR-1293 a cookie with a future exp but no valid signature is refused like an expired one', async () => {
  const tokens = [forged(600), await sign({ key: other.privateKey }), await sign({ iss: 'someone-else' }), await sign({ aud: 'other' }), await sign({ seconds: -10 })];
  for (const token of tokens) {
    const document = await guard(new NextRequest('https://projects.example.test/administration', { headers: { cookie: 'accessToken=' + token } })); // eslint-disable-line no-await-in-loop
    assert.equal(new URL(document.headers.get('location')).pathname, '/api/auth/resume');
    const data = await guard(new NextRequest('https://projects.example.test/projects-page', { headers: { cookie: 'accessToken=' + token } })); // eslint-disable-line no-await-in-loop
    assert.equal(data.status, 401);
    assert.equal(await verifySessionJwt(token, publicPem), null); // eslint-disable-line no-await-in-loop
  }
});
test('MAIR-1293 a well signed JWT without an expiry or a subject is no session', async () => {
  const base = () => new SignJWT({ role: 'Admin' }).setProtectedHeader({ alg: 'EdDSA' }).setIssuer('mairie360-core').setAudience('mairie360');
  for (const token of [await base().setSubject('2').sign(signer.privateKey), await base().setExpirationTime(Math.floor(Date.now() / 1000) + 60).sign(signer.privateKey)]) {
    assert.equal(await verifySessionJwt(token, publicPem), null); // eslint-disable-line no-await-in-loop
    const document = await guard(new NextRequest('https://projects.example.test/', { headers: { cookie: 'accessToken=' + token } })); // eslint-disable-line no-await-in-loop
    assert.equal(new URL(document.headers.get('location')).pathname, '/api/auth/resume');
  }
});
test('MAIR-1293 claims are only returned once verified, with every key of a rotation and escaped line breaks', async () => {
  const token = await sign({ role: 'Admin' });
  assert.equal((await verifySessionJwt(token, publicPem)).role, 'Admin');
  assert.equal((await verifySessionJwt(token, otherPem + publicPem)).role, 'Admin');
  assert.equal((await verifySessionJwt(token, publicPem.replace(/\n/g, '\\n'))).sub, '2');
  assert.equal(await verifySessionJwt(token, otherPem), null);
  assert.equal(await verifySessionJwt(token, undefined), null);
  assert.equal(await verifySessionJwt(undefined, publicPem), null);
});
test('MAIR-1293 without a usable public key every page fails closed instead of trusting the cookie', async () => {
  for (const publicKey of [undefined, '', 'not a key', '-----BEGIN PUBLIC KEY-----\nAAAA\n-----END PUBLIC KEY-----']) {
    const broken = createAuthGuard({ ...base, publicKey: () => publicKey, paths: {} });
    const result = await broken(new NextRequest('https://projects.example.test/', { headers: { cookie: 'accessToken=' + await sign() } })); // eslint-disable-line no-await-in-loop
    assert.equal(result.status, 503); assert.equal(result.headers.get('cache-control'), 'no-store');
  }
});
test('an invalid configured profile URL fails closed rather than throwing from the guard', async () => {
  const broken = createAuthGuard({ ...base, paths: {}, profileUrl: () => new URL('/?tab=profile', 'not-a-url').href });
  const result = await broken(new NextRequest('https://projects.example.test/profile', { headers: { cookie: 'accessToken=' + await sign() } }));
  assert.equal(result.status, 503); assert.equal(result.headers.get('cache-control'), 'no-store');
});
test('legacy profile redirects preserve the configured Settings path and query', async () => {
  const profile = createAuthGuard({ ...base, paths: {}, profileUrl: () => 'https://settings.example.test/account/?tab=profile' });
  const result = await profile(new NextRequest('https://projects.example.test/profile', { headers: { cookie: 'accessToken=' + await sign() } }));
  assert.equal(result.status, 307); assert.equal(result.headers.get('location'), 'https://settings.example.test/account/?tab=profile');
});
test('MAIR-1287 a secure guard reads only the host-only access cookie, never a plain one a sibling could plant', async () => {
  const token = await sign();
  const secure = createAuthGuard({ ...base, paths: { '/projects-page': { get: {} } }, secureCookies: () => true });
  const planted = await secure(new NextRequest('https://projects.example.test/', { headers: { cookie: 'accessToken=' + token } }));
  assert.equal(new URL(planted.headers.get('location')).pathname, '/api/auth/resume');
  const own = await secure(new NextRequest('https://projects.example.test/', { headers: { cookie: '__Host-accessToken=' + token } }));
  assert.equal(own.headers.get('location'), null); assert.ok(own.headers.get('content-security-policy'));
});
test('MAIR-1322 the guard adds the configured connect sources to the page CSP and ignores a broken configuration', async () => {
  const token = await sign();
  const request = () => new NextRequest('https://projects.example.test/', { headers: { cookie: 'accessToken=' + token } });
  const storage = createAuthGuard({ ...base, paths: {}, contentSecurityPolicy: () => ({ connectSources: ['https://bucket.s3.fr-par.scw.cloud/', undefined] }) });
  assert.match((await storage(request())).headers.get('content-security-policy'), /connect-src 'self' https:\/\/bucket\.s3\.fr-par\.scw\.cloud(;|$)/);
  const broken = createAuthGuard({ ...base, paths: {}, contentSecurityPolicy: () => { throw new Error('bad configuration'); } });
  assert.match((await broken(request())).headers.get('content-security-policy'), /connect-src 'self';/);
  assert.match((await guard(request())).headers.get('content-security-policy'), /connect-src 'self';/);
});
test('MAIR-1307 pages get a CSP without inline styles and the matching Reporting-Endpoints header', async () => {
  const token = await sign();
  const request = () => new NextRequest('https://projects.example.test/', { headers: { cookie: 'accessToken=' + token } });
  const result = await guard(request());
  const policy = result.headers.get('content-security-policy');
  assert.match(policy, /style-src-attr 'none'/); assert.doesNotMatch(policy, /unsafe-inline/);
  assert.match(policy, /report-to csp-endpoint$/); assert.doesNotMatch(policy, /report-uri/);
  assert.equal(result.headers.get('reporting-endpoints'), 'csp-endpoint="/api/csp-report"');
  const custom = createAuthGuard({ ...base, paths: {}, cspReportPath: '/security/csp' });
  assert.equal((await custom(request())).headers.get('reporting-endpoints'), 'csp-endpoint="/security/csp"');
  const silent = withContentSecurityPolicy(new NextRequest('https://projects.example.test/'), { reportPath: false });
  assert.equal(silent.headers.get('reporting-endpoints'), null); assert.doesNotMatch(silent.headers.get('content-security-policy'), /report-/);
});
