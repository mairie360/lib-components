import { NextRequest, NextResponse } from 'next/server.js';
import { publicOrigin, serviceBase } from './config';
import { rejectSessionMutation, renewedSessionCookies, renewUserSession, userAgentOf } from './refresh';
import { readSessionCookies, setSessionCookies, validSessionToken } from './session';
import type { SessionPeerConfig } from './session-peer';

function unavailable(status:number) {
  const message=status===401?'Votre session a expiré.':status===409?'La session vient d’être renouvelée par un autre onglet.':'La session est temporairement indisponible.';
  return NextResponse.json({message},{status,headers:{'Cache-Control':'no-store'}});
}
async function renewAtOwner(request:NextRequest,config:SessionPeerConfig):Promise<NextResponse> {
  if (config.session) {
    // This front owns the session: the renewal is shared with its `/api/auth/refresh` route and its proxy.
    const renewed=await renewUserSession(request,config.session);
    if (!('session' in renewed)) return unavailable([401,409].includes(renewed.status)?renewed.status:503);
    const cookies=renewedSessionCookies(renewed,config.session);
    if (!cookies) return unavailable(503);
    const receipt=NextResponse.json({message:'Session renouvelée.'},{headers:{'Cache-Control':'no-store'}});
    for (const cookie of cookies) receipt.headers.append('Set-Cookie',cookie);
    return receipt;
  }
  const own = publicOrigin(config.frontUrl()), login = serviceBase(config.loginUrl());
  if (process.env.NODE_ENV === 'production' && !process.env.COOKIE_DOMAIN?.trim()) return unavailable(503);
  const token = request.cookies.get('refreshToken')?.value;
  if (!own || !login || (process.env.NODE_ENV === 'production' && !login.startsWith('https:'))) return unavailable(503);
  if (!validSessionToken(token)) return unavailable(401);
  try {
    const response = await fetch(new URL('/api/auth/refresh', login),{
      method:'POST',headers:{Accept:'application/json','Content-Type':'application/json',Origin:own,'Sec-Fetch-Site':'same-site',Cookie:`refreshToken=${encodeURIComponent(token)}`,...userAgentOf(request)},
      body:'{}',cache:'no-store',redirect:'manual',signal:AbortSignal.timeout(12000),
    });
    // 409: superseded by a concurrent renewal, not a lost session.
    if (!response.ok) { await response.body?.cancel(); return unavailable([401,409].includes(response.status)?response.status:503); }
    const session=readSessionCookies(response); const body:unknown=await response.json();
    if (!session || !body || typeof body!=='object' || !('message' in body) || typeof body.message!=='string' || !body.message.trim()) return unavailable(502);
    const receipt=NextResponse.json({message:'Session renouvelée.'},{headers:{'Cache-Control':'no-store'}});
    setSessionCookies(receipt,session,{secure:process.env.NODE_ENV==='production',domain:process.env.COOKIE_DOMAIN?.trim()||undefined});
    return receipt;
  } catch {return unavailable(503);}
}
export function createSessionRefreshProxy(config:SessionPeerConfig) {
  return async(request:NextRequest) => {
    const rejected=rejectSessionMutation(request,[config.frontUrl()]);
    return rejected ?? renewAtOwner(request,config);
  };
}
/** A local document path of `own` (never `/api` nor `/_next`); `null` for anything else. Missing means `/`. */
export function localDestination(next:string|null,own:string):URL|null {
  const value=next ?? '/';
  if (!value.startsWith('/') || value.startsWith('//') || /[\\\x00-\x20\x7f]/.test(value) || /^\/(?:api|_next)(?:\/|\?|$)/.test(value)) return null;
  const destination=new URL(value,own);
  return destination.origin!==own || /^\/(?:api|_next)(?:\/|$)/.test(destination.pathname) ? null : destination;
}
/** Only local document paths can be resumed; no tokens enter a redirect URL. */
export function createSessionResumeHandler(config:SessionPeerConfig) {
  return async(request:NextRequest):Promise<NextResponse> => {
    const own=publicOrigin(config.frontUrl()); if (!own) return unavailable(503);
    const destination=localDestination(request.nextUrl.searchParams.get('next'),own);
    if (!destination) return unavailable(400);
    const renewed=await renewAtOwner(request,config);
    if (renewed.ok) {
      const result=NextResponse.redirect(destination,303);
      for(const cookie of renewed.headers.getSetCookie()) result.headers.append('Set-Cookie',cookie);
      result.headers.set('Cache-Control','no-store');return result;
    }
    // A 409 (another tab renewed the session meanwhile) is answered as is, never redirected: until that tab's cookies
    // reach the browser, the page would send the replaced ones again and come back here.
    if (renewed.status!==401) return renewed;
    const login=publicOrigin(config.loginUrl());if(!login) return unavailable(503);
    const target=new URL('/',login);target.searchParams.set('redirect',destination.href);
    const response=NextResponse.redirect(target,303);response.headers.set('Cache-Control','no-store');return response;
  };
}
