/**
 * Names of the session cookies a front sets for itself. On HTTPS they carry the `__Host-` / `__Secure-` prefixes:
 * the browser refuses them with a `Domain` attribute or from another host, so a neighbouring sub-domain can neither
 * read nor plant them. Plain HTTP (local development) cannot use the prefixes and keeps the plain names.
 */
export function sessionCookieNames(secure: boolean): { access: string; refresh: string } {
  return secure ? { access: '__Host-accessToken', refresh: '__Secure-refreshToken' } : { access: 'accessToken', refresh: 'refreshToken' };
}

/** Secure cookies by default in production, as the fronts configure their session. */
export function defaultSecureCookies(): boolean {
  return process.env.NODE_ENV === 'production';
}
