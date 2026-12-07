"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/kit/shared.ts
var shared_exports = {};
__export(shared_exports, {
  FRONT_URL_KEYS: () => FRONT_URL_KEYS,
  NEW_PASSWORD_HINT: () => NEW_PASSWORD_HINT,
  NEW_PASSWORD_MIN_LENGTH: () => NEW_PASSWORD_MIN_LENGTH,
  NEW_PASSWORD_RULE_MESSAGE: () => NEW_PASSWORD_RULE_MESSAGE,
  NONCE_REQUEST_HEADER: () => NONCE_REQUEST_HEADER,
  TOTP_CODE_LENGTH: () => TOTP_CODE_LENGTH,
  buildContentSecurityPolicy: () => buildContentSecurityPolicy,
  checkNewPassword: () => checkNewPassword,
  civilDateInZone: () => civilDateInZone,
  createNonce: () => createNonce,
  defaultSecureCookies: () => defaultSecureCookies,
  formatInstanceDate: () => formatInstanceDate,
  frontUrl: () => frontUrl,
  getInstanceTimeZone: () => getInstanceTimeZone,
  instanceTimeZone: () => instanceTimeZone,
  isExpiredJwt: () => isExpiredJwt,
  jwtDisplayRole: () => jwtDisplayRole,
  normalizeDisplayRole: () => normalizeDisplayRole,
  normalizeRecoveryCode: () => normalizeRecoveryCode,
  normalizeTotpCode: () => normalizeTotpCode,
  pageStateUrl: () => pageStateUrl,
  parseFrontUrl: () => parseFrontUrl,
  publicFrontHref: () => publicFrontHref,
  publicOrigin: () => publicOrigin,
  readFrontUrlsFromEnv: () => readFrontUrlsFromEnv,
  readPageUrlState: () => readPageUrlState,
  serviceBase: () => serviceBase,
  sessionCookieNames: () => sessionCookieNames,
  setBrowserFrontUrls: () => setBrowserFrontUrls,
  setInstanceTimeZone: () => setInstanceTimeZone,
  settingsProfileUrl: () => settingsProfileUrl,
  subscribePageReturn: () => subscribePageReturn,
  urlChoice: () => urlChoice,
  urlDate: () => urlDate,
  urlPage: () => urlPage,
  urlText: () => urlText
});
module.exports = __toCommonJS(shared_exports);

// src/kit/csp.ts
var NONCE_REQUEST_HEADER = "x-nonce";
function buildContentSecurityPolicy(nonce, isDevelopment = false) {
  const scriptSources = ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'"];
  if (isDevelopment) scriptSources.push("'unsafe-eval'");
  return [
    "default-src 'self'",
    `script-src ${scriptSources.join(" ")}`,
    `style-src 'self' 'nonce-${nonce}'`,
    "style-src-attr 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    // Declared rather than left to the script-src fallback: scanners (ZAP 10055)
    // treat an undefined worker-src as a wildcard. No front starts a worker from
    // another origin, blob: or data:.
    "worker-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'"
  ].join("; ");
}
function createNonce() {
  return btoa(crypto.randomUUID());
}

// src/kit/front-urls.ts
var FRONT_URL_KEYS = [
  "LOGIN_FRONT_URL",
  "DASHBOARD_FRONT_URL",
  "PROJECT_FRONT_URL",
  "CALENDAR_FRONT_URL",
  "MESSAGE_FRONT_URL",
  "ELEARNING_FRONT_URL",
  "SETTINGS_FRONT_URL",
  "ADMINISTRATION_FRONT_URL",
  "EMAIL_FRONT_URL",
  "FILES_FRONT_URL"
];
var browserFrontUrls = {};
function readFrontUrlsFromEnv() {
  var _a;
  const urls = {};
  for (const key of FRONT_URL_KEYS) {
    const value = (_a = process.env[key]) == null ? void 0 : _a.trim();
    if (value) urls[key] = value;
  }
  return urls;
}
function setBrowserFrontUrls(urls) {
  browserFrontUrls = urls;
}
function frontUrl(key) {
  return typeof window === "undefined" ? readFrontUrlsFromEnv()[key] : browserFrontUrls[key];
}

// src/kit/password.ts
var NEW_PASSWORD_MIN_LENGTH = 12;
var NEW_PASSWORD_RULE_MESSAGE = "Utilisez au moins 12 caract\xE8res.";
var NEW_PASSWORD_HINT = "12 caract\xE8res minimum. \xC9vitez les mots de passe courants, votre e-mail, votre pr\xE9nom et votre nom.";
function checkNewPassword(value) {
  return Array.from(value != null ? value : "").length >= NEW_PASSWORD_MIN_LENGTH ? null : NEW_PASSWORD_RULE_MESSAGE;
}

// src/kit/one-time-code.ts
var TOTP_CODE_LENGTH = 6;
function normalizeTotpCode(value) {
  return value.replace(/\D/g, "").slice(0, TOTP_CODE_LENGTH);
}
function normalizeRecoveryCode(value) {
  const compact = value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 8);
  return compact.length > 4 ? `${compact.slice(0, 4)}-${compact.slice(4)}` : compact;
}

// src/server/config.ts
function serviceBase(value) {
  if (!(value == null ? void 0 : value.trim())) return "";
  try {
    const url = new URL(value.trim());
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.search || url.hash) return "";
    return url.href.replace(/\/+$/, "");
  } catch (e) {
    return "";
  }
}
function publicOrigin(value) {
  const base = serviceBase(value);
  return base ? new URL(base).origin : void 0;
}

// src/kit/session-cookies.ts
function sessionCookieNames(secure) {
  return secure ? { access: "__Host-accessToken", refresh: "__Secure-refreshToken" } : { access: "accessToken", refresh: "refreshToken" };
}
function defaultSecureCookies() {
  return process.env.NODE_ENV === "production";
}

// src/kit/parse-front-url.ts
function parseFrontUrl(value) {
  if (!(value == null ? void 0 : value.trim())) return void 0;
  try {
    const url = new URL(value.trim());
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) {
      return void 0;
    }
    return url;
  } catch (e) {
    return void 0;
  }
}

// src/kit/page-url-state.ts
function readPageUrlState(search, schema) {
  const params = new URLSearchParams(search);
  return Object.fromEntries(Object.entries(schema).map(([key, field]) => {
    const values = params.getAll(key);
    return [key, values.length === 1 && field.accept(values[0]) ? values[0] : field.defaultValue];
  }));
}
function pageStateUrl(href, patch, schema) {
  const url = new URL(href);
  for (const [key, value] of Object.entries(patch)) {
    const field = Object.prototype.hasOwnProperty.call(schema, key) ? schema[key] : void 0;
    if (!field) continue;
    if (!field.accept(value) || value === field.defaultValue) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  }
  return `${url.pathname}${url.search}${url.hash}`;
}
var urlChoice = (values, defaultValue = values[0]) => ({ defaultValue, accept: (value) => values.includes(value) });
var urlText = (maximum = 200) => ({ defaultValue: "", accept: (value) => value.length <= maximum && !/[\u0000-\u001f\u007f]/.test(value) });
var urlPage = { defaultValue: "1", accept: (value) => /^[1-9]\d{0,5}$/.test(value) };
var urlDate = {
  defaultValue: "",
  accept: (value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = /* @__PURE__ */ new Date(`${value}T12:00:00Z`);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }
};

// src/kit/page-return.ts
function subscribePageReturn(refresh) {
  var _a, _b;
  if (typeof window === "undefined" || typeof document === "undefined") return () => void 0;
  const browser = window;
  const page = document;
  let active = true;
  let pending = false;
  const receive = () => {
    if (page.hidden || pending) return;
    pending = true;
    queueMicrotask(() => {
      pending = false;
      if (active && !page.hidden) refresh();
    });
  };
  (_a = browser.addEventListener) == null ? void 0 : _a.call(browser, "focus", receive);
  (_b = page.addEventListener) == null ? void 0 : _b.call(page, "visibilitychange", receive);
  return () => {
    var _a2, _b2;
    active = false;
    (_a2 = browser.removeEventListener) == null ? void 0 : _a2.call(browser, "focus", receive);
    (_b2 = page.removeEventListener) == null ? void 0 : _b2.call(page, "visibilitychange", receive);
  };
}

// src/kit/shared.ts
function publicFrontHref(value) {
  if (!(value == null ? void 0 : value.trim())) return void 0;
  try {
    const url = new URL(value.trim());
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password ? url.href : void 0;
  } catch (e) {
    return void 0;
  }
}
function settingsProfileUrl(value) {
  const href = publicFrontHref(value);
  if (!href) return void 0;
  try {
    return decodeURIComponent(new URL(href).pathname).split("/").some((part) => part.toLowerCase() === "profile") ? void 0 : href;
  } catch (e) {
    return void 0;
  }
}
var roles = {
  admin: "Admin",
  administrator: "Admin",
  administrateur: "Admin",
  responsable: "Responsable",
  manager: "Responsable",
  maire: "Maire",
  mayor: "Maire",
  user: "User",
  utilisateur: "User",
  agent: "User",
  guest: "Guest",
  invite: "Guest"
};
function normalizeDisplayRole(value) {
  if (typeof value !== "string") return void 0;
  const key = value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase().replace(/[\s_-]+/g, "").replace(/^role/, "");
  return roles[key];
}
function jwtDisplayRole(token) {
  var _a;
  if (!token || token.length > 16384) return "Guest";
  const parts = token.split(".");
  if (parts.length !== 3 || parts.some((part) => !/^[A-Za-z0-9_-]+$/.test(part))) return "Guest";
  try {
    const bytes = Uint8Array.from(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")), (character) => character.charCodeAt(0));
    const payload = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    if (!payload || typeof payload !== "object" || !("exp" in payload) || typeof payload.exp !== "number" || !Number.isFinite(payload.exp) || payload.exp * 1e3 <= Date.now()) return "Guest";
    return "role" in payload ? (_a = normalizeDisplayRole(payload.role)) != null ? _a : "Guest" : "Guest";
  } catch (e) {
    return "Guest";
  }
}
function isExpiredJwt(token) {
  if (!token || token.length > 16384) return true;
  const parts = token.split(".");
  if (parts.length !== 3 || parts.some((part) => !/^[A-Za-z0-9_-]+$/.test(part))) return true;
  try {
    const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
    return !payload || typeof payload !== "object" || !("exp" in payload) || typeof payload.exp !== "number" || !Number.isFinite(payload.exp) || payload.exp * 1e3 <= Date.now();
  } catch (e) {
    return true;
  }
}
var browserTimeZone = "UTC";
function instanceTimeZone(value) {
  if (value) try {
    return new Intl.DateTimeFormat("en", { timeZone: value }).resolvedOptions().timeZone;
  } catch (e) {
  }
  return "UTC";
}
function setInstanceTimeZone(value) {
  browserTimeZone = instanceTimeZone(value);
}
function getInstanceTimeZone() {
  return typeof window === "undefined" ? instanceTimeZone(process.env.INSTANCE_TIMEZONE) : browserTimeZone;
}
function civilDateInZone(date, timeZone = getInstanceTimeZone()) {
  const parts = new Intl.DateTimeFormat("en", { timeZone: instanceTimeZone(timeZone), year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date);
  const part = (name) => parts.find((value) => value.type === name).value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}
function formatInstanceDate(value, timeZone = getInstanceTimeZone()) {
  if (!value.trim()) return value;
  const civil = /^\d{4}-\d{2}-\d{2}$/.test(value);
  const date = new Date(civil ? `${value}T12:00:00Z` : value);
  if (!Number.isFinite(date.valueOf())) return value;
  return new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: civil ? "UTC" : instanceTimeZone(timeZone) }).format(date);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  FRONT_URL_KEYS,
  NEW_PASSWORD_HINT,
  NEW_PASSWORD_MIN_LENGTH,
  NEW_PASSWORD_RULE_MESSAGE,
  NONCE_REQUEST_HEADER,
  TOTP_CODE_LENGTH,
  buildContentSecurityPolicy,
  checkNewPassword,
  civilDateInZone,
  createNonce,
  defaultSecureCookies,
  formatInstanceDate,
  frontUrl,
  getInstanceTimeZone,
  instanceTimeZone,
  isExpiredJwt,
  jwtDisplayRole,
  normalizeDisplayRole,
  normalizeRecoveryCode,
  normalizeTotpCode,
  pageStateUrl,
  parseFrontUrl,
  publicFrontHref,
  publicOrigin,
  readFrontUrlsFromEnv,
  readPageUrlState,
  serviceBase,
  sessionCookieNames,
  setBrowserFrontUrls,
  setInstanceTimeZone,
  settingsProfileUrl,
  subscribePageReturn,
  urlChoice,
  urlDate,
  urlPage,
  urlText
});
//# sourceMappingURL=shared.cjs.map