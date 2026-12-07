import { NextRequest, NextResponse } from 'next/server.js';

type AuthGuardConfig = {
    paths: Record<string, Record<string, unknown>>;
    frontUrl: () => string;
    loginUrl: () => string;
    profileUrl?: () => string | undefined;
    /** HTTPS session cookies (`__Host-accessToken`); production by default, like the session handlers. */
    secureCookies?: () => boolean;
};
declare function isContractDataPath(pathname: string, paths: AuthGuardConfig['paths']): boolean;
declare function withContentSecurityPolicy(request: NextRequest): NextResponse;
declare function createAuthGuard(config: AuthGuardConfig): (request: NextRequest) => NextResponse;

export { type AuthGuardConfig, createAuthGuard, isContractDataPath, withContentSecurityPolicy };
