import { NextResponse, NextRequest } from 'next/server.js';
export { S as SESSION_JWT_AUDIENCE, a as SESSION_JWT_ISSUER, h as hasSessionPublicKey, v as verifySessionJwt } from './session-jwt-CVt4pYHM.cjs';
export { s as sessionCookieNames } from './session-cookies-CyHV-jI5.cjs';
import 'jose';

type SessionCookies = {
    accessToken: string;
    refreshToken: string;
    maxAge: number;
};
/**
 * `secure`: HTTPS cookies, named with the `__Host-` / `__Secure-` prefixes and never given a `Domain`.
 * `domain`: the instance's parent domain. It no longer scopes the session cookies: it only lets the published end-session
 * URL be checked and, in a secure deployment, expires the shared cookies the former fronts set on that domain.
 */
type SessionCookieOptions = {
    secure: boolean;
    domain?: string;
};
/** The session cookies a request carries, under the names `options` give; nothing else is read. */
declare function requestSessionTokens(request: {
    cookies: {
        get(name: string): {
            value: string;
        } | undefined;
    };
}, options: SessionCookieOptions): {
    access?: string;
    refresh?: string;
};
/** Read the published User Set-Cookie protocol, without adopting upstream cookie scopes. */
declare function readSessionCookies(response: Response): SessionCookies | null | undefined;
/** Bound browser lifetime to the JWT expiry; decoding is not authentication. */
declare function accessCookieMaxAge(token: string): number;
declare function setSessionCookies(response: NextResponse, session: SessionCookies, options: SessionCookieOptions): void;
declare function clearSessionCookies(response: NextResponse, options: SessionCookieOptions): void;
declare function validSessionToken(token: string | undefined): token is string;

type SessionServerConfig = {
    /** Base URL of BFF User: `/auth/refresh` and `/auth/logout`, the session delivered as `Set-Cookie`. */
    userBffUrl?: () => string;
    /**
     * Base URL of the authentication API, called without a BFF. When set it is the upstream, with its own
     * protocol: `POST /api/v1/sessions/refresh` answers the access JWT in the `Authorization` header and the
     * rotated refresh token in the body, `POST /api/v1/auth/logout` ends the session of a refresh token.
     */
    authApiUrl?: () => string;
    /**
     * Base URL of a BFF that relays the authentication API's protocol unchanged under `POST /auth/refresh` and
     * `POST /auth/logout`: the front that owns the session cookies renews and ends its session through its own BFF.
     * Ignored when `authApiUrl` is set.
     */
    sessionBffUrl?: () => string;
    cookieOptions: () => SessionCookieOptions;
    allowedOrigins: () => readonly string[];
    trustedHeaders?: (request: NextRequest) => Record<string, string>;
};
type Renewal = {
    session: SessionCookies;
    expiresAt: number;
} | {
    status: number;
};
declare function rejectSessionMutation(request: NextRequest, origins: readonly string[]): NextResponse | null;
/**
 * The configured upstream of the session owner: the authentication API when it is set, then a BFF relaying its
 * protocol (`viaBff`), BFF User otherwise. `authApi` tells the protocol: JWT in `Authorization`, rotated token in the body.
 */
declare function sessionUpstream(config: SessionServerConfig): {
    base: string;
    authApi: boolean;
    viaBff?: true;
};
/** Paths of the renewal, the sign-out, and the session handoff (issue and exchange of a code) on the configured upstream. */
declare function sessionPaths(config: SessionServerConfig): {
    refresh: string;
    logout: string;
    handoff: string;
    exchange: string;
};
/** Session of an authentication API renewal: `Authorization: Bearer <jwt>` and `{ refresh_token }`. */
declare function readAuthApiSession(response: Response, body: unknown): SessionCookies | null;
/** Coordinate the renewal of the configured upstream at the Login owner. */
declare function renewUserSession(request: NextRequest, config: SessionServerConfig): Promise<Renewal>;
/**
 * `Set-Cookie` headers of a renewal, the access cookie bounded by the time the renewal is still shared; `null` when the
 * renewed session has already expired.
 */
declare function renewedSessionCookies(renewed: {
    session: SessionCookies;
    expiresAt: number;
}, config: SessionServerConfig): string[] | null;
declare function createSessionRefreshHandler(config: SessionServerConfig): (request: NextRequest) => Promise<NextResponse>;
/** Remove handover state after explicit logout; a cached renewal cannot restore it. */
declare function forgetUserSession(baseUrl: string, refreshToken: string | undefined): void;

type PublishedPaths = Record<string, Record<string, unknown>>;
type SessionProxyConfig = {
    baseUrl: () => string;
    paths: PublishedPaths;
    /** The Login front that renews the session of a front that does not own it. Unused with `session`. */
    loginUrl?: () => string;
    frontUrl: () => string;
    /**
     * The session this front owns (`sessionBffUrl`): a 401 is renewed in process, through the same shared renewal as
     * its own `/api/auth/refresh` route, instead of asking the Login front.
     */
    session?: SessionServerConfig;
    trustedHeaders?: (request: NextRequest) => Record<string, string>;
    maxBodyBytes?: number;
};
/** Only an existing published route and method can reach the configured BFF. */
declare function proxyPublishedBffRequest(request: NextRequest, path: string[], config: SessionProxyConfig): Promise<Response>;

/** Only the published Keycloak end-session URL may leave the trusted instance. */
declare function sessionLogoutUrl(value: unknown, domain: string | undefined, allowedOrigins: readonly string[]): string | undefined;
/** Revocation upstream, then cookie expiry whatever its outcome; a GET never invokes this handler. */
declare function createSessionLogoutHandler(config: SessionServerConfig): (request: NextRequest) => Promise<NextResponse>;

type SessionPeerConfig = {
    loginUrl: () => string;
    frontUrl: () => string;
    /** The session this front owns: `createSessionResumeHandler` renews it in process instead of asking Login. */
    session?: SessionServerConfig;
};
/** A frontend's explicit POST delegates revocation to the same Login owner. */
declare function createSessionLogoutProxy(config: SessionPeerConfig): (request: NextRequest) => Promise<Response>;

declare function createSessionRefreshProxy(config: SessionPeerConfig): (request: NextRequest) => Promise<NextResponse<unknown>>;
/** A local document path of `own` (never `/api` nor `/_next`); `null` for anything else. Missing means `/`. */
declare function localDestination(next: string | null, own: string): URL | null;
/** Only local document paths can be resumed; no tokens enter a redirect URL. */
declare function createSessionResumeHandler(config: SessionPeerConfig): (request: NextRequest) => Promise<NextResponse>;

type SessionHandoffConfig = {
    /** Public URL of this front: the destination of `next` must be one of its document paths. */
    frontUrl: () => string;
    /** Public URL of the Login front, where a spent or expired code sends the agent. */
    loginUrl: () => string;
    /** The session this front owns: where the code is exchanged and how the cookies are set. */
    session: SessionServerConfig;
};
/**
 * `GET /api/auth/handoff?code=…&next=…` of the receiving front. Only a navigation coming from a sibling front of the
 * instance (`Sec-Fetch-Site: same-site`) is accepted, so a link mailed or pasted to an agent cannot sign them into
 * someone else's session. The code is spent once upstream; a spent or expired one sends the agent back to Login.
 */
declare function createSessionHandoffHandler(config: SessionHandoffConfig): (request: NextRequest) => Promise<NextResponse>;
/**
 * Trades the refresh token the Login front holds for a one-time code (`201 { code, expires_in }`). The refresh token is
 * rotated upstream: once a code is issued the caller must drop its own session cookies.
 */
declare function requestSessionHandoff(request: NextRequest, config: SessionServerConfig, refreshToken: string): Promise<{
    code: string;
} | {
    status: number;
}>;
/** URL of the receiving front's handoff route for `code`, back to its document path `next`; `undefined` if invalid. */
declare function sessionHandoffUrl(frontUrl: string | undefined, code: string, next?: string | null): string | undefined;

export { type PublishedPaths, type SessionCookieOptions, type SessionCookies, type SessionHandoffConfig, type SessionPeerConfig, type SessionProxyConfig, type SessionServerConfig, accessCookieMaxAge, clearSessionCookies, createSessionHandoffHandler, createSessionLogoutHandler, createSessionLogoutProxy, createSessionRefreshHandler, createSessionRefreshProxy, createSessionResumeHandler, forgetUserSession, localDestination, proxyPublishedBffRequest, readAuthApiSession, readSessionCookies, rejectSessionMutation, renewUserSession, renewedSessionCookies, requestSessionHandoff, requestSessionTokens, sessionHandoffUrl, sessionLogoutUrl, sessionPaths, sessionUpstream, setSessionCookies, validSessionToken };
