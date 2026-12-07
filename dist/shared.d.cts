export { d as defaultSecureCookies, s as sessionCookieNames } from './session-cookies-CyHV-jI5.cjs';

declare const NONCE_REQUEST_HEADER = "x-nonce";
declare function buildContentSecurityPolicy(nonce: string, isDevelopment?: boolean): string;
declare function createNonce(): string;

declare const FRONT_URL_KEYS: readonly ["LOGIN_FRONT_URL", "DASHBOARD_FRONT_URL", "PROJECT_FRONT_URL", "CALENDAR_FRONT_URL", "MESSAGE_FRONT_URL", "ELEARNING_FRONT_URL", "SETTINGS_FRONT_URL", "ADMINISTRATION_FRONT_URL", "EMAIL_FRONT_URL", "FILES_FRONT_URL"];
type FrontUrlKey = (typeof FRONT_URL_KEYS)[number];
type FrontUrls = Partial<Record<FrontUrlKey, string>>;
/** Server only: reads the front URLs from the runtime environment. */
declare function readFrontUrlsFromEnv(): FrontUrls;
/** Called by FrontUrlsProvider with the values the root layout read on the server. */
declare function setBrowserFrontUrls(urls: FrontUrls): void;
/**
 * Resolves a front URL when it is used, never at module load: on the server it is
 * read from the environment, in the browser from what the root layout sent.
 */
declare function frontUrl(key: FrontUrlKey): string | undefined;

/**
 * MAIR-837, MAIR-757: the Mairie360 password rule, shared by every front where an agent chooses a password
 * (Login first connection and reset, Settings, Administration). Core API applies the CNIL 2022 policy: at least
 * 12 characters, no commonly used password, nothing from the account's e-mail, first name or last name, and no
 * character-class rule. The front can only check the length; Core API checks the rest.
 */
declare const NEW_PASSWORD_MIN_LENGTH = 12;
/** Error message shown when the new password is too short. */
declare const NEW_PASSWORD_RULE_MESSAGE = "Utilisez au moins 12 caract\u00E8res.";
/** Help text of the « nouveau mot de passe » field (Figma `Field/Password`, `Field/NewPassword`): the whole policy. */
declare const NEW_PASSWORD_HINT = "12 caract\u00E8res minimum. \u00C9vitez les mots de passe courants, votre e-mail, votre pr\u00E9nom et votre nom.";
/** Returns the error message, or `null` when the value is long enough. Length counts characters, not UTF-16 units. */
declare function checkNewPassword(value: string): string | null;

/** Length of a TOTP code (authenticator app). */
declare const TOTP_CODE_LENGTH = 6;
/** MAIR-1067: keeps the digits of what the user typed or pasted (« 123 456 », « 123-456 ») and stops at six. */
declare function normalizeTotpCode(value: string): string;
/**
 * MAIR-1067: a recovery code is shown as `A1B2-C3D4`: uppercase letters and digits, a dash after the fourth
 * character. Accepts what the user typed or pasted with spaces, lowercase or no dash, and stops at eight
 * characters. A trailing dash is never added, so the user can delete back through it.
 */
declare function normalizeRecoveryCode(value: string): string;

/** Configured HTTP(S) service bases must never accept caller-controlled destinations. */
declare function serviceBase(value: string | undefined): string;
declare function publicOrigin(value: string | undefined): string | undefined;

/** Parse an explicitly configured frontend destination without inventing a host. */
declare function parseFrontUrl(value: string | undefined): URL | undefined;

type UrlField = {
    defaultValue: string;
    accept: (value: string) => boolean;
};
type UrlSchema = Readonly<Record<string, UrlField>>;
declare function readPageUrlState(search: string, schema: UrlSchema): Record<string, string>;
/** Preserve links to an event/project and other query parameters owned by the caller. */
declare function pageStateUrl(href: string, patch: Record<string, string>, schema: UrlSchema): string;
declare const urlChoice: (values: readonly string[], defaultValue?: string) => UrlField;
declare const urlText: (maximum?: number) => UrlField;
declare const urlPage: UrlField;
declare const urlDate: UrlField;

/** Coalesce foreground events and release subscriptions when the page unmounts. */
declare function subscribePageReturn(refresh: () => void): () => void;

declare function publicFrontHref(value: string | undefined): string | undefined;
declare function settingsProfileUrl(value: string | undefined): string | undefined;
type DisplayRole = 'Admin' | 'Responsable' | 'Maire' | 'User' | 'Guest';
declare function normalizeDisplayRole(value: unknown): DisplayRole | undefined;
/** This decoding controls navigation display only. BFFs authenticate every operation. */
declare function jwtDisplayRole(token: string | undefined): DisplayRole;
declare function isExpiredJwt(token: string | undefined): boolean;
declare function instanceTimeZone(value: string | undefined): string;
declare function setInstanceTimeZone(value: string | undefined): void;
declare function getInstanceTimeZone(): string;
declare function civilDateInZone(date: Date, timeZone?: string): string;
declare function formatInstanceDate(value: string, timeZone?: string): string;

export { type DisplayRole, FRONT_URL_KEYS, type FrontUrlKey, type FrontUrls, NEW_PASSWORD_HINT, NEW_PASSWORD_MIN_LENGTH, NEW_PASSWORD_RULE_MESSAGE, NONCE_REQUEST_HEADER, TOTP_CODE_LENGTH, type UrlField, type UrlSchema, buildContentSecurityPolicy, checkNewPassword, civilDateInZone, createNonce, formatInstanceDate, frontUrl, getInstanceTimeZone, instanceTimeZone, isExpiredJwt, jwtDisplayRole, normalizeDisplayRole, normalizeRecoveryCode, normalizeTotpCode, pageStateUrl, parseFrontUrl, publicFrontHref, publicOrigin, readFrontUrlsFromEnv, readPageUrlState, serviceBase, setBrowserFrontUrls, setInstanceTimeZone, settingsProfileUrl, subscribePageReturn, urlChoice, urlDate, urlPage, urlText };
