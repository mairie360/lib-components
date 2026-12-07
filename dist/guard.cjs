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
  SESSION_JWT_AUDIENCE: () => SESSION_JWT_AUDIENCE,
  SESSION_JWT_ISSUER: () => SESSION_JWT_ISSUER,
  createAuthGuard: () => createAuthGuard,
  hasSessionPublicKey: () => hasSessionPublicKey,
  isContractDataPath: () => isContractDataPath,
  verifySessionJwt: () => verifySessionJwt,
  withContentSecurityPolicy: () => withContentSecurityPolicy
});
module.exports = __toCommonJS(guard_exports);
var import_server = require("next/server.js");

// src/kit/session-jwt.ts
var import_jose = require("jose");
var SESSION_JWT_ISSUER = "mairie360-core";
var SESSION_JWT_AUDIENCE = "mairie360";
var imported = /* @__PURE__ */ new Map();
function publicKeys(value) {
  var _a;
  const blocks = (_a = (value != null ? value : "").replace(/\\n/g, "\n").match(/-----BEGIN PUBLIC KEY-----[\s\S]+?-----END PUBLIC KEY-----/g)) != null ? _a : [];
  return Promise.all(blocks.map((block) => {
    let key = imported.get(block);
    if (!key) {
      key = (0, import_jose.importSPKI)(block, "EdDSA").catch(() => null);
      imported.set(block, key);
    }
    return key;
  })).then((keys) => keys.filter((key) => key !== null));
}
async function hasSessionPublicKey(value) {
  return (await publicKeys(value)).length > 0;
}
async function verifySessionJwt(token, publicKey) {
  if (!token) return null;
  for (const key of await publicKeys(publicKey)) {
    try {
      return (await (0, import_jose.jwtVerify)(token, key, { algorithms: ["EdDSA"], issuer: SESSION_JWT_ISSUER, audience: SESSION_JWT_AUDIENCE, requiredClaims: ["exp", "sub"] })).payload;
    } catch (e) {
    }
  }
  return null;
}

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
  return async (request) => {
    var _a, _b;
    const pathname = request.nextUrl.pathname;
    if (["/openapi.json", "/swagger.json"].includes(pathname)) return import_server.NextResponse.json({ error: { message: "Route inconnue." } }, { status: 404, headers: { "Cache-Control": "no-store" } });
    const accessCookie = sessionCookieNames(((_a = config.secureCookies) != null ? _a : defaultSecureCookies)()).access;
    const publicKey = config.publicKey();
    if (!await hasSessionPublicKey(publicKey)) return new import_server.NextResponse("Connexion temporairement indisponible.", { status: 503, headers: { "Cache-Control": "no-store" } });
    if (!await verifySessionJwt((_b = request.cookies.get(accessCookie)) == null ? void 0 : _b.value, publicKey)) {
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
  SESSION_JWT_AUDIENCE,
  SESSION_JWT_ISSUER,
  createAuthGuard,
  hasSessionPublicKey,
  isContractDataPath,
  verifySessionJwt,
  withContentSecurityPolicy
});
//# sourceMappingURL=guard.cjs.map