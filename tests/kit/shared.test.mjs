import test from 'node:test';
import assert from 'node:assert/strict';
import { jwtDisplayRole, instanceTimeZone, civilDateInZone, formatInstanceDate, buildContentSecurityPolicy, buildReportingEndpoints, CSP_REPORT_GROUP, DEFAULT_CSP_REPORT_PATH, publicFrontHref, settingsProfileUrl } from '../../dist/shared.js';
const jwt = claims => `e30.${Buffer.from(JSON.stringify(claims)).toString('base64url')}.signature`;

test('a valid unexpired role claim controls display with one alias table', () => {
  for (const role of ['Admin', 'administrator', 'Administrateur', 'ROLE_ADMIN', 'rôle-administrateur']) assert.equal(jwtDisplayRole(jwt({exp:Date.now()/1000+60,role})), 'Admin');
  for (const token of ['', 'opaque', jwt({role:'Admin'}), jwt({exp:1,role:'Admin'}), jwt({exp:Date.now()/1000+60,roles:['Admin']})]) assert.equal(jwtDisplayRole(token), 'Guest');
  assert.equal(jwtDisplayRole(jwt({exp:Date.now()/1000+60,role:'Responsable'})), 'Responsable');
});

test('instance dates do not depend on the browser timezone and preserve civil dates', () => {
  assert.equal(civilDateInZone(new Date('2026-10-14T21:30:00Z'), 'Indian/Reunion'), '2026-10-15');
  assert.equal(civilDateInZone(new Date('2026-03-29T00:30:00Z'), 'Europe/Paris'), '2026-03-29');
  assert.equal(formatInstanceDate('2026-10-14T21:30:00Z', 'Indian/Reunion'), '15/10/2026');
  assert.equal(formatInstanceDate('2026-10-14', 'Indian/Reunion'), '14/10/2026');
  assert.equal(instanceTimeZone('invalid/zone'), 'UTC');
});

test('shared CSP keeps production scripts restricted to nonce and strict dynamic', () => {
  assert.match(buildContentSecurityPolicy('example'), /script-src 'self' 'nonce-example' 'strict-dynamic'/);
  assert.doesNotMatch(buildContentSecurityPolicy('example'), /unsafe-eval/);
});
test('MAIR-1268 shared CSP declares worker-src and no wildcard source', () => {
  const policy = buildContentSecurityPolicy('example');
  assert.match(policy, /(^|; )worker-src 'self'(;|$)/);
  for (const directive of policy.split('; ')) {
    for (const source of directive.split(/\s+/).slice(1)) {
      assert.doesNotMatch(source, /\*/, `${directive}: wildcard source`);
      assert.doesNotMatch(source, /^https?:$/, `${directive}: bare scheme`);
    }
  }
});
test('MAIR-1307 shared CSP refuses inline style attributes', () => {
  const policy = buildContentSecurityPolicy('example');
  assert.match(policy, /(^|; )style-src-attr 'none'(;|$)/);
  assert.match(policy, /(^|; )style-src 'self' 'nonce-example'(;|$)/);
  assert.doesNotMatch(policy, /unsafe-inline/);
  assert.doesNotMatch(buildContentSecurityPolicy('example', true), /unsafe-inline/);
});
test('MAIR-1307 shared CSP reports violations to the same-origin endpoint by default', () => {
  assert.equal(CSP_REPORT_GROUP, 'csp-endpoint');
  assert.equal(DEFAULT_CSP_REPORT_PATH, '/api/csp-report');
  const policy = buildContentSecurityPolicy('example');
  assert.match(policy, /(^|; )report-to csp-endpoint$/);
  // ZAP 10055 raises a notice on the deprecated report-uri: the policy uses the Reporting API alone.
  assert.doesNotMatch(policy, /report-uri/);
  assert.equal(buildReportingEndpoints(), 'csp-endpoint="/api/csp-report"');
});
test('MAIR-1307 the report endpoint is configurable or can be left out', () => {
  const custom = buildContentSecurityPolicy('example', false, { reportPath: '/security/csp' });
  assert.match(custom, /report-to csp-endpoint$/); assert.doesNotMatch(custom, /report-uri/);
  assert.equal(buildReportingEndpoints('/security/csp'), 'csp-endpoint="/security/csp"');
  const silent = buildContentSecurityPolicy('example', false, { reportPath: false });
  assert.doesNotMatch(silent, /report-(to|uri)/);
  assert.match(silent, /style-src-attr 'none'/);
});
test('public profile destinations preserve configured paths and refuse legacy loops',()=>{
  assert.equal(settingsProfileUrl('https://settings.example.test/account/?tab=profile'),'https://settings.example.test/account/?tab=profile');
  for(const value of [undefined,'','not-a-url','javascript:alert(1)','https://name:secret@example.test/']) assert.equal(publicFrontHref(value),undefined);
  for(const value of ['https://settings.example.test/profile/','https://settings.example.test/%70rofile','https://settings.example.test/%ff']) assert.equal(settingsProfileUrl(value),undefined);
});
test('MAIR-1322 the CSP opens connect-src to the configured storage origins only', () => {
  const policy = buildContentSecurityPolicy('example', false, {
    connectSources: [
      'https://mairie360-elearning.s3.fr-par.scw.cloud/formations/pdf/x.pdf?X-Amz-Signature=abc',
      'https://mairie360-elearning.s3.fr-par.scw.cloud',
      'http://localhost:9090',
      undefined, '', 'not-a-url', 'javascript:alert(1)', 'https://user:secret@example.test',
      "https://evil.test; script-src *", '*', 'https://*.example.test', 'data:text/plain,x',
    ],
  });
  const connect = policy.split('; ').find((directive) => directive.startsWith('connect-src '));
  assert.equal(connect, "connect-src 'self' https://mairie360-elearning.s3.fr-par.scw.cloud http://localhost:9090");
  // Every other directive is the default one.
  assert.equal(policy.replace(connect, "connect-src 'self'"), buildContentSecurityPolicy('example'));
  assert.match(buildContentSecurityPolicy('example'), /(^|; )connect-src 'self'(;|$)/);
});
