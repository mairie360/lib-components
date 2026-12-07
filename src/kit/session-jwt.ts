import { importSPKI, jwtVerify, type JWTPayload } from 'jose';

/** Issuer and audience of the session JWTs the authentication service signs (EdDSA, Ed25519). */
export const SESSION_JWT_ISSUER = 'mairie360-core';
export const SESSION_JWT_AUDIENCE = 'mairie360';

type PublicKey = Awaited<ReturnType<typeof importSPKI>>;
const imported = new Map<string, Promise<PublicKey | null>>();

/**
 * The public keys of `JWT_PUBLIC_KEY`: one PEM block, or several during a rotation; `\n`-escaped line breaks
 * (as an environment variable often carries them) are accepted. An unreadable block is skipped.
 */
function publicKeys(value: string | undefined): Promise<PublicKey[]> {
  const blocks = (value ?? '').replace(/\\n/g, '\n').match(/-----BEGIN PUBLIC KEY-----[\s\S]+?-----END PUBLIC KEY-----/g) ?? [];
  return Promise.all(blocks.map(block => {
    let key = imported.get(block);
    if (!key) {
      key = importSPKI(block, 'EdDSA').catch(() => null);
      imported.set(block, key);
    }
    return key;
  })).then(keys => keys.filter((key): key is PublicKey => key !== null));
}

/** Whether `JWT_PUBLIC_KEY` holds at least one usable Ed25519 public key. */
export async function hasSessionPublicKey(value: string | undefined): Promise<boolean> {
  return (await publicKeys(value)).length > 0;
}

/**
 * The claims of a session JWT whose EdDSA signature, issuer, audience and expiry check out against one of the keys of
 * `publicKey` (`JWT_PUBLIC_KEY`); `null` for anything else: forged, expired or without expiry, another algorithm, no key. Only claims
 * returned here may drive what a page shows (role, menu entries); the BFF still authorizes every piece of data.
 */
export async function verifySessionJwt(token: string | undefined, publicKey: string | undefined): Promise<JWTPayload | null> {
  if (!token) return null;
  for (const key of await publicKeys(publicKey)) {
    try {
      // Each key is tried in turn during a rotation: a signature failure with one is expected.
      return (await jwtVerify(token, key, { algorithms: ['EdDSA'], issuer: SESSION_JWT_ISSUER, audience: SESSION_JWT_AUDIENCE, requiredClaims: ['exp', 'sub'] })).payload; // eslint-disable-line no-await-in-loop
    } catch { /* next key */ }
  }
  return null;
}
