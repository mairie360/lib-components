// MAIR-1246: the runtime both fronts (Login_Web_Service, Mairie360_Web_Service) used to copy, now served by the lib:
// the upstream URL of the same-origin relay, the client address headers, the public page middleware and the Next
// configuration. The cases are the ones the fronts tested on their copies.
import test from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server.js';
import { configuredServiceUrl, trustedClientIpHeaders } from '../../dist/next.js';
import { createPublicPageGuard } from '../../dist/guard.js';
import { createFrontNextConfig, frontSecurityHeaders } from '../../dist/next-config.js';

const withEnv = (values, run) => {
  const saved = Object.fromEntries(Object.keys(values).map(name => [name, process.env[name]]));
  for (const [name, value] of Object.entries(values)) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
  try { return run(); } finally {
    for (const [name, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
};

for (const [name, value] of [
  ['missing', undefined], ['empty', ''], ['blank', '   '], ['malformed', 'not-a-url'], ['unsupported protocol', 'file:///tmp/auth'],
  ['embedded credentials', 'http://user:password@example.test'], ['query string', 'http://auth.example?token=example'],
  ['fragment', 'http://auth.example#fragment'],
]) {
  test(`a ${name} upstream URL is refused`, () => {
    withEnv({ AUTH_API_URL: value }, () => assert.equal(configuredServiceUrl('AUTH_API_URL'), ''));
  });
}

test('the configured upstream is kept as written, trimmed and without trailing slashes', () => {
  withEnv({ AUTH_API_URL: '  http://auth.example/  ' }, () => assert.equal(configuredServiceUrl('AUTH_API_URL'), 'http://auth.example'));
  withEnv({ AUTH_API_URL: 'http://Auth.Example:80/base///' }, () => assert.equal(configuredServiceUrl('AUTH_API_URL'), 'http://Auth.Example:80/base'));
});

test('the first variable that is set wins, even when it is empty', () => {
  withEnv({ MAIRIE360_BFF_URL: undefined, BFF_MAIRIE360_BASE_URL: 'http://bff:4000' }, () =>
    assert.equal(configuredServiceUrl('MAIRIE360_BFF_URL', 'BFF_MAIRIE360_BASE_URL'), 'http://bff:4000'));
  withEnv({ MAIRIE360_BFF_URL: 'https://bff.example/', BFF_MAIRIE360_BASE_URL: 'http://bff:4000' }, () =>
    assert.equal(configuredServiceUrl('MAIRIE360_BFF_URL', 'BFF_MAIRIE360_BASE_URL'), 'https://bff.example'));
  withEnv({ MAIRIE360_BFF_URL: '', BFF_MAIRIE360_BASE_URL: 'http://bff:4000' }, () =>
    assert.equal(configuredServiceUrl('MAIRIE360_BFF_URL', 'BFF_MAIRIE360_BASE_URL'), ''));
  assert.equal(configuredServiceUrl(), '');
});

const requestWith = headers => new Request('http://front.test/', { headers });

test('client address headers are relayed only behind the ingress that owns them', () => {
  const forwarded = requestWith({ 'x-forwarded-for': '203.0.113.7, 10.0.0.2', 'x-real-ip': '203.0.113.7' });
  withEnv({ TRUST_INGRESS_IP_HEADERS: undefined }, () => assert.deepEqual(trustedClientIpHeaders(forwarded), {}));
  withEnv({ TRUST_INGRESS_IP_HEADERS: 'TRUE' }, () => assert.deepEqual(trustedClientIpHeaders(forwarded), {}, 'only the exact opt-in value'));
  withEnv({ TRUST_INGRESS_IP_HEADERS: 'true' }, () => {
    assert.deepEqual(trustedClientIpHeaders(forwarded), { 'x-forwarded-for': '203.0.113.7, 10.0.0.2', 'x-real-ip': '203.0.113.7' });
    assert.deepEqual(trustedClientIpHeaders(requestWith({ 'x-forwarded-for': '   ' })), {}, 'blank values are dropped');
    assert.deepEqual(trustedClientIpHeaders(requestWith({})), {});
  });
});

test('the public page middleware sets a fresh nonce CSP on every page', () => {
  const guard = createPublicPageGuard();
  const first = guard(new NextRequest('http://localhost:5000/'));
  const second = guard(new NextRequest('http://localhost:5000/'));
  const nonce = first.headers.get('x-middleware-request-x-nonce');
  assert.ok(nonce);
  assert.equal(first.headers.get('x-middleware-next'), '1');
  const csp = first.headers.get('content-security-policy');
  assert.match(csp, new RegExp(`script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`));
  assert.match(csp, /(^|; )worker-src 'self'(;|$)/);
  assert.equal(first.headers.get('x-middleware-request-content-security-policy'), csp);
  assert.notEqual(second.headers.get('x-middleware-request-x-nonce'), nonce);
  assert.equal(first.headers.get('cache-control'), null);
  assert.equal(first.headers.get('referrer-policy'), null);
});

test('private pages are neither cached nor sent as a referrer, and their token stays out of the headers', () => {
  const guard = createPublicPageGuard({ privatePaths: ['/reset-password', '/forgot-password'] });
  for (const pathname of ['/reset-password?token=disposable-token', '/forgot-password']) {
    const response = guard(new NextRequest('https://login.example.test' + pathname));
    assert.equal(response.headers.get('referrer-policy'), 'no-referrer');
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.doesNotMatch([...response.headers].map(String).join(' '), /disposable-token/);
  }
  const page = guard(new NextRequest('https://login.example.test/reset-password-help'));
  assert.equal(page.headers.get('cache-control'), null);
});

test('the shared Next configuration keeps the security headers and the front packages', async () => {
  const config = withEnv({ GITHUB_ACTIONS: undefined, MAIRIE360_BUNDLE_PROVENANCE: undefined }, () => createFrontNextConfig({ transpilePackages: ['@mairie360/auth-api-openapi'] }));
  assert.equal(config.poweredByHeader, false);
  assert.equal(config.output, 'standalone');
  assert.equal(config.productionBrowserSourceMaps, false);
  assert.deepEqual(config.transpilePackages, ['@mairie360/auth-api-openapi']);
  assert.deepEqual(config.experimental, { optimizePackageImports: ['@mairie360/lib-components'] });
  const [rule, ...others] = await config.headers();
  assert.deepEqual(others, []);
  assert.equal(rule.source, '/:path*');
  assert.deepEqual(rule.headers.map(({ key }) => key).sort(), ['Cross-Origin-Embedder-Policy', 'Cross-Origin-Opener-Policy', 'Cross-Origin-Resource-Policy', 'Permissions-Policy', 'Referrer-Policy', 'X-Content-Type-Options', 'X-Frame-Options']);
  assert.deepEqual(rule.headers, frontSecurityHeaders.map(header => ({ ...header })));
  assert.equal(rule.headers.find(({ key }) => key === 'X-Frame-Options').value, 'DENY');
  rule.headers[0].value = 'changed';
  assert.equal(frontSecurityHeaders[0].value, 'DENY', 'a front cannot change the shared headers');
});

test('browser source maps are only emitted by the CI bundle measurement build', () => {
  const sourceMaps = env => withEnv(env, () => createFrontNextConfig({ transpilePackages: [] }).productionBrowserSourceMaps);
  assert.equal(sourceMaps({ GITHUB_ACTIONS: 'true', MAIRIE360_BUNDLE_PROVENANCE: '1' }), true);
  assert.equal(sourceMaps({ GITHUB_ACTIONS: 'true', MAIRIE360_BUNDLE_PROVENANCE: undefined }), false);
  assert.equal(sourceMaps({ GITHUB_ACTIONS: undefined, MAIRIE360_BUNDLE_PROVENANCE: '1' }), false);
});
