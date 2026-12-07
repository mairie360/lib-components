import { NextResponse, NextRequest } from 'next/server.js';

type SessionCookies = {
    accessToken: string;
    refreshToken: string;
    maxAge: number;
};
type SessionCookieOptions = {
    secure: boolean;
    domain?: string;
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
/** Paths of the renewal and of the sign-out on the configured upstream. */
declare function sessionPaths(config: SessionServerConfig): {
    refresh: string;
    logout: string;
};
/** Coordinate the renewal of the configured upstream at the Login owner. */
declare function renewUserSession(request: NextRequest, config: SessionServerConfig): Promise<Renewal>;
/**
 * `Set-Cookie` headers of a renewal, the access cookie bounded by the time the renewal is still shared; `null` when the
 * shared cookie domain is missing in a secure deployment or the renewed session has already expired.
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
/** Only local document paths can be resumed; no tokens enter a redirect URL. */
declare function createSessionResumeHandler(config: SessionPeerConfig): (request: NextRequest) => Promise<NextResponse>;

export { type PublishedPaths, type SessionCookieOptions, type SessionCookies, type SessionPeerConfig, type SessionProxyConfig, type SessionServerConfig, accessCookieMaxAge, clearSessionCookies, createSessionLogoutHandler, createSessionLogoutProxy, createSessionRefreshHandler, createSessionRefreshProxy, createSessionResumeHandler, forgetUserSession, proxyPublishedBffRequest, readSessionCookies, rejectSessionMutation, renewUserSession, renewedSessionCookies, sessionLogoutUrl, sessionPaths, sessionUpstream, setSessionCookies, validSessionToken };
