import { NextRequest, NextResponse } from 'next/server.js';
export { S as SESSION_JWT_AUDIENCE, a as SESSION_JWT_ISSUER, h as hasSessionPublicKey, v as verifySessionJwt } from './session-jwt-CVt4pYHM.cjs';
import 'jose';

type AuthGuardConfig = {
    paths: Record<string, Record<string, unknown>>;
    frontUrl: () => string;
    loginUrl: () => string;
    profileUrl?: () => string | undefined;
    /**
     * `JWT_PUBLIC_KEY` of the authentication service (Ed25519 PEM, several blocks during a rotation). The access cookie
     * counts as a session only once its signature, issuer, audience and expiry check out against it; without a usable key
     * every page answers 503 rather than trusting unverified claims.
     */
    publicKey: () => string | undefined;
    /** HTTPS session cookies (`__Host-accessToken`); production by default, like the session handlers. */
    secureCookies?: () => boolean;
};
declare function isContractDataPath(pathname: string, paths: AuthGuardConfig['paths']): boolean;
declare function withContentSecurityPolicy(request: NextRequest): NextResponse;
declare function createAuthGuard(config: AuthGuardConfig): (request: NextRequest) => Promise<NextResponse>;

export { type AuthGuardConfig, createAuthGuard, isContractDataPath, withContentSecurityPolicy };
