import { JWTPayload } from 'jose';

/** Issuer and audience of the session JWTs the authentication service signs (EdDSA, Ed25519). */
declare const SESSION_JWT_ISSUER = "mairie360-core";
declare const SESSION_JWT_AUDIENCE = "mairie360";
/** Whether `JWT_PUBLIC_KEY` holds at least one usable Ed25519 public key. */
declare function hasSessionPublicKey(value: string | undefined): Promise<boolean>;
/**
 * The claims of a session JWT whose EdDSA signature, issuer, audience and expiry check out against one of the keys of
 * `publicKey` (`JWT_PUBLIC_KEY`); `null` for anything else: forged, expired or without expiry, another algorithm, no key. Only claims
 * returned here may drive what a page shows (role, menu entries); the BFF still authorizes every piece of data.
 */
declare function verifySessionJwt(token: string | undefined, publicKey: string | undefined): Promise<JWTPayload | null>;

export { SESSION_JWT_AUDIENCE as S, SESSION_JWT_ISSUER as a, hasSessionPublicKey as h, verifySessionJwt as v };
