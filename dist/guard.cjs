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

// src/kit/guard.ts
var guard_exports = {};
__export(guard_exports, {
  createAuthGuard: () => createAuthGuard,
  isContractDataPath: () => isContractDataPath,
  withContentSecurityPolicy: () => withContentSecurityPolicy
});
module.exports = __toCommonJS(guard_exports);
var import_server = require("next/server.js");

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

// src/kit/guard.ts
function isContractDataPath(pathname, paths) {
  const segments = pathname.split("/").filter(Boolean);
  return Object.keys(paths).some((template) => {
    const parts = template.split("/").filter(Boolean);
    return parts.length === segments.length && parts.every((part, index) => /^\{[^}]+\}$/.test(part) || part === segments[index]);
  });
}
function withContentSecurityPolicy(request) {
  const nonce = createNonce();
  const policy = buildContentSecurityPolicy(nonce, process.env.NODE_ENV === "development");
  const headers = new Headers(request.headers);
  headers.set(NONCE_REQUEST_HEADER, nonce);
  headers.set("Content-Security-Policy", policy);
  const response = import_server.NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", policy);
  return response;
}
function createAuthGuard(config) {
  return (request) => {
    var _a, _b;
    const pathname = request.nextUrl.pathname;
    if (["/openapi.json", "/swagger.json"].includes(pathname)) return import_server.NextResponse.json({ error: { message: "Route inconnue." } }, { status: 404, headers: { "Cache-Control": "no-store" } });
    const accessCookie = sessionCookieNames(((_a = config.secureCookies) != null ? _a : defaultSecureCookies)()).access;
    if (isExpiredJwt((_b = request.cookies.get(accessCookie)) == null ? void 0 : _b.value)) {
      if (isContractDataPath(pathname, config.paths) || !["GET", "HEAD"].includes(request.method)) {
        return import_server.NextResponse.json({ error: { message: "Votre session a expir\xE9. Veuillez vous reconnecter." } }, { status: 401, headers: { "Cache-Control": "no-store", "X-Mairie360-Login-Required": "true" } });
      }
      const own = publicOrigin(config.frontUrl());
      if (!own) return new import_server.NextResponse("Connexion temporairement indisponible.", { status: 503, headers: { "Cache-Control": "no-store" } });
      const resume = new URL("/api/auth/resume", own);
      resume.searchParams.set("next", pathname + request.nextUrl.search);
      const response = import_server.NextResponse.redirect(resume);
      response.headers.set("Cache-Control", "no-store");
      return response;
    }
    if ((pathname === "/profile" || pathname.startsWith("/profile/")) && config.profileUrl) {
      let profile;
      try {
        profile = config.profileUrl();
      } catch (e) {
      }
      const destination = publicFrontHref(profile);
      const response = destination ? import_server.NextResponse.redirect(destination) : new import_server.NextResponse("Param\xE8tres indisponibles.", { status: 503 });
      response.headers.set("Cache-Control", "no-store");
      return response;
    }
    return withContentSecurityPolicy(request);
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createAuthGuard,
  isContractDataPath,
  withContentSecurityPolicy
});
//# sourceMappingURL=guard.cjs.map