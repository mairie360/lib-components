import test from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server.js';
import { createAuthGuard, withContentSecurityPolicy } from '../../dist/guard.js';
const guard=createAuthGuard({frontUrl:()=> 'https://projects.example.test',loginUrl:()=> 'https://login.example.test',paths:{'/projects-page':{get:{}}}});
test('missing and opaque credentials return data 401 and documents to local resume',()=>{
  for(const cookie of ['', 'accessToken=opaque']) {
    const document=guard(new NextRequest('https://projects.example.test/?view=board',{headers:{cookie}}));
    const target=new URL(document.headers.get('location')); assert.equal(target.origin,'https://projects.example.test');
    assert.equal(target.pathname,'/api/auth/resume'); assert.equal(target.searchParams.get('next'),'/?view=board');
    const data=guard(new NextRequest('https://projects.example.test/projects-page',{headers:{cookie}}));
    assert.equal(data.status,401); assert.equal(data.headers.get('location'),null);
  }
});
test('valid expiring JWT passes with a fresh CSP; the BFF still authorizes the data',()=>{
  const token='e30.'+Buffer.from(JSON.stringify({exp:Date.now()/1000+60})).toString('base64url')+'.signature';
  const result=guard(new NextRequest('https://projects.example.test/',{headers:{cookie:'accessToken='+token}}));
  assert.equal(result.headers.get('x-middleware-next'),'1'); assert.match(result.headers.get('content-security-policy'),/nonce-/);
});
test('an invalid configured profile URL fails closed rather than throwing from the guard',()=>{
  const token='e30.'+Buffer.from(JSON.stringify({exp:Date.now()/1000+60})).toString('base64url')+'.signature';
  const broken=createAuthGuard({frontUrl:()=> 'https://projects.example.test',loginUrl:()=> 'https://login.example.test',paths:{},profileUrl:()=>new URL('/?tab=profile','not-a-url').href});
  const result=broken(new NextRequest('https://projects.example.test/profile',{headers:{cookie:'accessToken='+token}}));
  assert.equal(result.status,503);assert.equal(result.headers.get('cache-control'),'no-store');
});
test('legacy profile redirects preserve the configured Settings path and query',()=>{
  const token='e30.'+Buffer.from(JSON.stringify({exp:Date.now()/1000+60})).toString('base64url')+'.signature';
  const profile=createAuthGuard({frontUrl:()=> 'https://projects.example.test',loginUrl:()=> 'https://login.example.test',paths:{},profileUrl:()=> 'https://settings.example.test/account/?tab=profile'});
  const result=profile(new NextRequest('https://projects.example.test/profile',{headers:{cookie:'accessToken='+token}}));
  assert.equal(result.status,307);assert.equal(result.headers.get('location'),'https://settings.example.test/account/?tab=profile');
});
test('MAIR-1287 a secure guard reads only the host-only access cookie, never a plain one a sibling could plant',()=>{
  const token='e30.'+Buffer.from(JSON.stringify({exp:Date.now()/1000+60})).toString('base64url')+'.signature';
  const secure=createAuthGuard({frontUrl:()=> 'https://projects.example.test',loginUrl:()=> 'https://login.example.test',paths:{'/projects-page':{get:{}}},secureCookies:()=>true});
  const planted=secure(new NextRequest('https://projects.example.test/',{headers:{cookie:'accessToken='+token}}));
  assert.equal(new URL(planted.headers.get('location')).pathname,'/api/auth/resume');
  const own=secure(new NextRequest('https://projects.example.test/',{headers:{cookie:'__Host-accessToken='+token}}));
  assert.equal(own.headers.get('location'),null); assert.ok(own.headers.get('content-security-policy'));
});
test('MAIR-1322 the guard adds the configured connect sources to the page CSP and ignores a broken configuration',()=>{
  const token='e30.'+Buffer.from(JSON.stringify({exp:Date.now()/1000+60})).toString('base64url')+'.signature';
  const request=()=>new NextRequest('https://projects.example.test/',{headers:{cookie:'accessToken='+token}});
  const storage=createAuthGuard({frontUrl:()=> 'https://projects.example.test',loginUrl:()=> 'https://login.example.test',paths:{},
    contentSecurityPolicy:()=>({connectSources:['https://bucket.s3.fr-par.scw.cloud/',undefined]})});
  assert.match(storage(request()).headers.get('content-security-policy'),/connect-src 'self' https:\/\/bucket\.s3\.fr-par\.scw\.cloud(;|$)/);
  const broken=createAuthGuard({frontUrl:()=> 'https://projects.example.test',loginUrl:()=> 'https://login.example.test',paths:{},
    contentSecurityPolicy:()=>{throw new Error('bad configuration');}});
  assert.match(broken(request()).headers.get('content-security-policy'),/connect-src 'self';/);
  assert.match(guard(request()).headers.get('content-security-policy'),/connect-src 'self';/);
});
test('MAIR-1307 pages get a CSP without inline styles and the matching Reporting-Endpoints header',()=>{
  const token='e30.'+Buffer.from(JSON.stringify({exp:Date.now()/1000+60})).toString('base64url')+'.signature';
  const result=guard(new NextRequest('https://projects.example.test/',{headers:{cookie:'accessToken='+token}}));
  const policy=result.headers.get('content-security-policy');
  assert.match(policy,/style-src-attr 'none'/);assert.doesNotMatch(policy,/unsafe-inline/);
  assert.match(policy,/report-to csp-endpoint; report-uri \/api\/csp-report$/);
  assert.equal(result.headers.get('reporting-endpoints'),'csp-endpoint="/api/csp-report"');
  const custom=createAuthGuard({frontUrl:()=> 'https://projects.example.test',loginUrl:()=> 'https://login.example.test',paths:{},cspReportPath:'/security/csp'});
  assert.equal(custom(new NextRequest('https://projects.example.test/',{headers:{cookie:'accessToken='+token}})).headers.get('reporting-endpoints'),'csp-endpoint="/security/csp"');
  const silent=withContentSecurityPolicy(new NextRequest('https://projects.example.test/'),{reportPath:false});
  assert.equal(silent.headers.get('reporting-endpoints'),null);assert.doesNotMatch(silent.headers.get('content-security-policy'),/report-/);
});
