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

// src/next.ts
var next_exports = {};
__export(next_exports, {
  SESSION_JWT_AUDIENCE: () => SESSION_JWT_AUDIENCE,
  SESSION_JWT_ISSUER: () => SESSION_JWT_ISSUER,
  accessCookieMaxAge: () => accessCookieMaxAge,
  clearSessionCookies: () => clearSessionCookies,
  createSessionHandoffHandler: () => createSessionHandoffHandler,
  createSessionLogoutHandler: () => createSessionLogoutHandler,
  createSessionLogoutProxy: () => createSessionLogoutProxy,
  createSessionRefreshHandler: () => createSessionRefreshHandler,
  createSessionRefreshProxy: () => createSessionRefreshProxy,
  createSessionResumeHandler: () => createSessionResumeHandler,
  forgetUserSession: () => forgetUserSession,
  hasSessionPublicKey: () => hasSessionPublicKey,
  localDestination: () => localDestination,
  proxyPublishedBffRequest: () => proxyPublishedBffRequest,
  readAuthApiSession: () => readAuthApiSession,
  readSessionCookies: () => readSessionCookies,
  rejectSessionMutation: () => rejectSessionMutation,
  renewUserSession: () => renewUserSession,
  renewedSessionCookies: () => renewedSessionCookies,
  requestSessionHandoff: () => requestSessionHandoff,
  requestSessionTokens: () => requestSessionTokens,
  sessionCookieNames: () => sessionCookieNames,
  sessionHandoffUrl: () => sessionHandoffUrl,
  sessionLogoutUrl: () => sessionLogoutUrl,
  sessionPaths: () => sessionPaths,
  sessionUpstream: () => sessionUpstream,
  setSessionCookies: () => setSessionCookies,
  validSessionToken: () => validSessionToken,
  verifySessionJwt: () => verifySessionJwt
});
module.exports = __toCommonJS(next_exports);

// src/server/session.ts
var import_server = require("next/server.js");

// src/kit/session-cookies.ts
function sessionCookieNames(secure) {
  return secure ? { access: "__Host-accessToken", refresh: "__Secure-refreshToken" } : { access: "accessToken", refresh: "refreshToken" };
}

// src/server/session.ts
function requestSessionTokens(request, options) {
  var _a2, _b;
  const names = sessionCookieNames(options.secure);
  return { access: (_a2 = request.cookies.get(names.access)) == null ? void 0 : _a2.value, refresh: (_b = request.cookies.get(names.refresh)) == null ? void 0 : _b.value };
}
function expireSharedCookies(response, options) {
  var _a2;
  const domain = (_a2 = options.domain) == null ? void 0 : _a2.trim();
  if (!options.secure || !domain) return;
  const common = { httpOnly: true, secure: true, sameSite: "strict", expires: /* @__PURE__ */ new Date(0), maxAge: 0, domain };
  response.cookies.set({ name: "accessToken", value: "", ...common, path: "/" });
  response.cookies.set({ name: "refreshToken", value: "", ...common, path: "/api" });
}
var cookieValue = (value) => typeof value === "string" && /^[\x21\x23-\x2b\x2d-\x3a\x3c-\x5b\x5d-\x7e]+$/.test(value);
function readSessionCookies(response) {
  var _a2, _b;
  const headers = response.headers.getSetCookie();
  const sessionHeaders = headers.filter((header) => ["accessToken", "refreshToken"].some((name) => header.trimStart().startsWith(name + "=")));
  if (!sessionHeaders.length) return void 0;
  for (const header of sessionHeaders) {
    const maxAge2 = (_a2 = header.match(/;\s*max-age\s*=\s*([^;]*)/i)) == null ? void 0 : _a2[1].trim();
    if (maxAge2 !== void 0 && (!/^-?\d+$/.test(maxAge2) || !Number.isFinite(Number(maxAge2)) || Number(maxAge2) <= 0)) return null;
    const expires = (_b = header.match(/;\s*expires\s*=\s*([^;]*)/i)) == null ? void 0 : _b[1].trim();
    if (expires !== void 0 && (!Number.isFinite(Date.parse(expires)) || Date.parse(expires) <= Date.now())) return null;
  }
  const cookies = new import_server.NextResponse(null, { headers: response.headers }).cookies;
  const access = cookies.get("accessToken"), refresh = cookies.get("refreshToken");
  if (!access || !refresh || !cookieValue(access.value) || !cookieValue(refresh.value)) return null;
  for (const name of ["accessToken", "refreshToken"]) if (sessionHeaders.filter((header) => header.trimStart().startsWith(name + "=")).length !== 1) return null;
  const lifetime = (cookie) => {
    var _a3;
    return Math.min(
      Infinity,
      (_a3 = cookie.maxAge) != null ? _a3 : Infinity,
      cookie.expires === void 0 ? Infinity : Math.floor((cookie.expires.valueOf() - Date.now()) / 1e3)
    );
  };
  const maxAge = Math.min(lifetime(access), accessCookieMaxAge(access.value));
  if (maxAge <= 0 || lifetime(refresh) <= 0) return null;
  return { accessToken: access.value, refreshToken: refresh.value, maxAge };
}
function accessCookieMaxAge(token) {
  const part = token.split(".")[1];
  if (!part) return 3600;
  try {
    const claims = JSON.parse(Buffer.from(part, "base64url").toString("utf8"));
    if (typeof claims !== "object" || claims === null || !("exp" in claims) || typeof claims.exp !== "number" || !Number.isSafeInteger(claims.exp)) return 3600;
    return Math.min(86400, Math.floor(claims.exp - Date.now() / 1e3));
  } catch (e) {
    return 3600;
  }
}
function setSessionCookies(response, session, options) {
  if (!cookieValue(session.accessToken) || !cookieValue(session.refreshToken) || !Number.isFinite(session.maxAge) || session.maxAge <= 0) throw new Error("Invalid session cookie pair");
  const maxAge = Math.min(session.maxAge, accessCookieMaxAge(session.accessToken));
  if (maxAge <= 0) throw new Error("Expired session cookie pair");
  const names = sessionCookieNames(options.secure), common = { httpOnly: true, secure: options.secure, sameSite: "strict" };
  expireSharedCookies(response, options);
  response.cookies.set(names.access, session.accessToken, { ...common, path: "/", maxAge });
  response.cookies.set(names.refresh, session.refreshToken, { ...common, path: "/api", maxAge: 30 * 86400 });
}
function clearSessionCookies(response, options) {
  const names = sessionCookieNames(options.secure), common = { httpOnly: true, secure: options.secure, sameSite: "strict", expires: /* @__PURE__ */ new Date(0), maxAge: 0 };
  expireSharedCookies(response, options);
  response.cookies.set(names.access, "", { ...common, path: "/" });
  response.cookies.set(names.refresh, "", { ...common, path: "/api" });
}
function validSessionToken(token) {
  return typeof token === "string" && cookieValue(token);
}

// src/server/refresh.ts
var import_node_crypto = require("crypto");
var import_server2 = require("next/server.js");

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

// src/server/refresh.ts
var flightKey = /* @__PURE__ */ Symbol.for("@mairie360/session-refresh-flights");
var state = globalThis;
var _a;
var flights = (_a = state[flightKey]) != null ? _a : state[flightKey] = /* @__PURE__ */ new Map();
var maximumFlights = 128;
function rejectSessionMutation(request, origins) {
  var _a2;
  const origin = request.headers.get("origin");
  const known = origins.flatMap((value) => {
    const parsed = publicOrigin(value);
    return parsed ? [parsed] : [];
  });
  const site = request.headers.get("sec-fetch-site");
  if (!origin || !known.includes(origin) || !["same-origin", "same-site"].includes(site != null ? site : "")) {
    return import_server2.NextResponse.json({ message: "Cette demande doit provenir d\u2019un outil Mairie360 autoris\xE9." }, { status: 403, headers: { "Cache-Control": "no-store" } });
  }
  if (((_a2 = request.headers.get("content-type")) == null ? void 0 : _a2.split(";", 1)[0].trim().toLowerCase()) !== "application/json") {
    return import_server2.NextResponse.json({ message: "La requ\xEAte doit utiliser le format JSON." }, { status: 415, headers: { "Cache-Control": "no-store" } });
  }
  return null;
}
function sessionUpstream(config) {
  var _a2;
  if (config.authApiUrl) return { base: serviceBase(config.authApiUrl()), authApi: true };
  if (config.sessionBffUrl) return { base: serviceBase(config.sessionBffUrl()), authApi: true, viaBff: true };
  return { base: serviceBase((_a2 = config.userBffUrl) == null ? void 0 : _a2.call(config)), authApi: false };
}
function sessionPaths(config) {
  const { authApi, viaBff } = sessionUpstream(config);
  return authApi && !viaBff ? { refresh: "/api/v1/sessions/refresh", logout: "/api/v1/auth/logout", handoff: "/api/v1/auth/session/handoff", exchange: "/api/v1/auth/session/exchange" } : { refresh: "/auth/refresh", logout: "/auth/logout", handoff: "/auth/handoff", exchange: "/auth/exchange" };
}
function readAuthApiSession(response, body) {
  var _a2, _b;
  const accessToken = (_b = (_a2 = response.headers.get("authorization")) == null ? void 0 : _a2.match(/^Bearer\s+(\S+)$/i)) == null ? void 0 : _b[1];
  const refreshToken = typeof body === "object" && body !== null && "refresh_token" in body ? body.refresh_token : void 0;
  if (!validSessionToken(accessToken) || typeof refreshToken !== "string" || !validSessionToken(refreshToken)) return null;
  const maxAge = accessCookieMaxAge(accessToken);
  return maxAge > 0 ? { accessToken, refreshToken, maxAge } : null;
}
function userAgentOf(request) {
  const value = request.headers.get("user-agent");
  return value ? { "User-Agent": value } : {};
}
function keyFor(base, refresh) {
  return base + ":" + (0, import_node_crypto.createHash)("sha256").update(refresh).digest("hex");
}
async function renewUserSession(request, config) {
  const { base, authApi } = sessionUpstream(config);
  const token = requestSessionTokens(request, config.cookieOptions()).refresh;
  if (!base) return { status: 503 };
  if (!validSessionToken(token)) return { status: 401 };
  const key = keyFor(base, token), now = Date.now();
  for (const [existingKey, flight2] of flights) if (flight2.retainUntil <= now) flights.delete(existingKey);
  const existing = flights.get(key);
  if (existing) {
    const completed2 = await existing.result;
    return existing.invalidated ? { status: 401 } : completed2;
  }
  if (new Set(flights.values()).size >= maximumFlights) return { status: 503 };
  const flight = { result: Promise.resolve({ status: 503 }), retainUntil: Infinity, invalidated: false };
  const result = (async () => {
    var _a2;
    try {
      const response = await fetch(base + sessionPaths(config).refresh, {
        // The browser's User-Agent is the device Core records when the token turns out to be reused.
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json", ...userAgentOf(request), ...(_a2 = config.trustedHeaders) == null ? void 0 : _a2.call(config, request) },
        body: JSON.stringify({ refresh_token: token }),
        cache: "no-store",
        redirect: "manual",
        signal: AbortSignal.timeout(1e4)
      });
      if (response.status !== 200) return { status: response.status >= 400 && response.status < 600 ? response.status : 502 };
      const body = await response.json();
      const session = authApi ? readAuthApiSession(response, body) : readSessionCookies(response);
      if (!session || session.refreshToken === token) return { status: 502 };
      if (!authApi && (typeof body !== "object" || body === null || !("message" in body) || typeof body.message !== "string")) return { status: 502 };
      return { session, expiresAt: Date.now() + session.maxAge * 1e3 };
    } catch (e) {
      return { status: 502 };
    }
  })();
  flight.result = result;
  flights.set(key, flight);
  const completed = await result;
  if (flight.invalidated) return { status: 401 };
  if ("session" in completed) {
    flight.retainUntil = Math.min(Date.now() + 3e4, completed.expiresAt);
    flights.set(keyFor(base, completed.session.refreshToken), flight);
  } else flights.delete(key);
  return completed;
}
function renewedSessionCookies(renewed, config) {
  const options = config.cookieOptions();
  const maxAge = Math.min(renewed.session.maxAge, Math.floor((renewed.expiresAt - Date.now()) / 1e3));
  if (maxAge <= 0) return null;
  const response = new import_server2.NextResponse(null);
  setSessionCookies(response, { ...renewed.session, maxAge }, options);
  return response.headers.getSetCookie();
}
function createSessionRefreshHandler(config) {
  return async function POST(request) {
    const rejected = rejectSessionMutation(request, config.allowedOrigins());
    if (rejected) return rejected;
    const options = config.cookieOptions();
    const renewed = await renewUserSession(request, config);
    if (!("session" in renewed)) return import_server2.NextResponse.json({ message: renewed.status === 409 ? "La session vient d\u2019\xEAtre renouvel\xE9e par un autre onglet." : "La session n\u2019a pas pu \xEAtre renouvel\xE9e." }, { status: renewed.status, headers: { "Cache-Control": "no-store" } });
    const maxAge = Math.min(renewed.session.maxAge, Math.floor((renewed.expiresAt - Date.now()) / 1e3));
    if (maxAge <= 0) return import_server2.NextResponse.json({ message: "La session a expir\xE9." }, { status: 401, headers: { "Cache-Control": "no-store" } });
    const response = import_server2.NextResponse.json({ message: "Session renouvel\xE9e." }, { headers: { "Cache-Control": "no-store" } });
    setSessionCookies(response, { ...renewed.session, maxAge }, options);
    return response;
  };
}
function forgetUserSession(baseUrl, refreshToken) {
  if (!refreshToken) return;
  const found = flights.get(keyFor(serviceBase(baseUrl), refreshToken));
  if (!found) return;
  found.invalidated = true;
  for (const [key, flight] of flights) if (flight === found) flights.delete(key);
}

// src/server/proxy.ts
var requestHeaderNames = ["accept", "accept-language", "content-type", "if-match", "if-none-match", "if-modified-since", "if-unmodified-since", "user-agent", "x-request-id", "last-event-id"];
var responseHeaderNames = ["content-type", "content-disposition", "etag", "last-modified", "retry-after", "allow", "x-request-id"];
async function readBoundedBody(request, maximum) {
  var _a2;
  if (Number((_a2 = request.headers.get("content-length")) != null ? _a2 : 0) > maximum) return null;
  if (!request.body) return new ArrayBuffer(0);
  const reader = request.body.getReader();
  const chunks = [];
  let length = 0;
  const read = async () => {
    const chunk = await reader.read();
    if (chunk.done) {
      const result = new Uint8Array(length);
      let offset = 0;
      for (const item of chunks) {
        result.set(item, offset);
        offset += item.length;
      }
      return result.buffer;
    }
    length += chunk.value.byteLength;
    if (length > maximum) {
      await reader.cancel();
      return null;
    }
    chunks.push(chunk.value);
    return read();
  };
  try {
    return await read();
  } finally {
    reader.releaseLock();
  }
}
var errorResponse = (status, message, loginRequired = false, superseded = false) => Response.json({ error: { message } }, {
  status,
  headers: { "Cache-Control": "no-store", ...loginRequired ? { "X-Mairie360-Login-Required": "true", "X-Mairie360-Refresh-Refused": "true" } : {}, ...superseded ? { "X-Mairie360-Refresh-Superseded": "true" } : {} }
});
async function proxyPublishedBffRequest(request, path, config) {
  var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
  if (path.length === 1 && ["openapi.json", "swagger.json"].includes(path[0])) return errorResponse(404, "Route inconnue.");
  if (path.some((part) => !part || part === "." || part === ".." || /[\/\\\x00-\x1f\x7f]/.test(part))) return errorResponse(400, "Chemin invalide.");
  const route = Object.entries(config.paths).find(([template]) => {
    const parts = template.split("/").filter(Boolean);
    return parts.length === path.length && parts.every((part, index) => /^\{[^}]+\}$/.test(part) || part === path[index]);
  });
  if (!route) return errorResponse(404, "Route inconnue.");
  const allowed = Object.keys(route[1]).filter((method) => ["get", "post", "put", "patch", "delete", "head", "options"].includes(method)).map((method) => method.toUpperCase());
  if (allowed.includes("GET") && !allowed.includes("HEAD")) allowed.push("HEAD");
  if (!allowed.includes(request.method)) return Response.json({ error: { message: "M\xE9thode non autoris\xE9e." } }, { status: 405, headers: { "Cache-Control": "no-store", Allow: allowed.join(", ") } });
  const base = serviceBase(config.baseUrl());
  if (!base) return errorResponse(503, "Le service n\u2019est pas configur\xE9.");
  const origin = request.headers.get("origin"), ownOrigin = publicOrigin(config.frontUrl());
  const site = request.headers.get("sec-fetch-site");
  if (site === "cross-site" || origin && origin !== ownOrigin || !["GET", "HEAD", "OPTIONS"].includes(request.method) && site && !["same-origin", "none"].includes(site)) return errorResponse(403, "Cette demande doit provenir de cet outil Mairie360.");
  const target = new URL(base + "/" + path.map(encodeURIComponent).join("/"));
  target.search = new URL(request.url).search;
  const headers = new Headers();
  for (const name of requestHeaderNames) {
    const value = request.headers.get(name);
    if (value !== null) headers.set(name, value);
  }
  for (const [name, value] of Object.entries((_b = (_a2 = config.trustedHeaders) == null ? void 0 : _a2.call(config, request)) != null ? _b : {})) headers.set(name, value);
  const ownCookies = (_c = config.session) == null ? void 0 : _c.cookieOptions();
  const access = ownCookies ? requestSessionTokens(request, ownCookies).access : (_d = request.cookies.get("accessToken")) == null ? void 0 : _d.value;
  if (validSessionToken(access)) headers.set("Authorization", `Bearer ${access}`);
  let body;
  if (!["GET", "HEAD"].includes(request.method)) {
    try {
      const read = await readBoundedBody(request, (_e = config.maxBodyBytes) != null ? _e : 1024 * 1024);
      if (read === null) return errorResponse(413, "Le corps de la requ\xEAte est trop volumineux.");
      body = read;
    } catch (e) {
      return errorResponse(400, "Le corps de la requ\xEAte est invalide.");
    }
  }
  if (body && body.byteLength > 0) {
    const declared = Object.keys((_h = (_g = (_f = route[1][request.method.toLowerCase()]) == null ? void 0 : _f.requestBody) == null ? void 0 : _g.content) != null ? _h : {}).map((type) => type.split(";")[0].trim().toLowerCase());
    if (declared.length > 0 && !declared.includes((_j = (_i = headers.get("content-type")) == null ? void 0 : _i.split(";")[0].trim().toLowerCase()) != null ? _j : "")) return errorResponse(415, "Type de contenu non pris en charge.");
  }
  let renewedCookies = [];
  try {
    const send = () => fetch(target, { method: request.method, headers, body, cache: "no-store", redirect: "manual", signal: AbortSignal.timeout(15e3) });
    let upstream = await send();
    if (upstream.status === 401 && path[0] !== "auth") {
      const refresh = ownCookies ? requestSessionTokens(request, ownCookies).refresh : (_k = request.cookies.get("refreshToken")) == null ? void 0 : _k.value;
      const login = serviceBase((_l = config.loginUrl) == null ? void 0 : _l.call(config)), origin2 = publicOrigin(config.frontUrl());
      if (!validSessionToken(refresh)) return errorResponse(401, "Votre session doit \xEAtre renouvel\xE9e.");
      if (config.session) {
        await ((_m = upstream.body) == null ? void 0 : _m.cancel());
        const renewed = await renewUserSession(request, config.session);
        if (!("session" in renewed)) {
          if (renewed.status === 409) return errorResponse(401, "La session vient d\u2019\xEAtre renouvel\xE9e par un autre onglet.", false, true);
          return errorResponse(renewed.status === 401 ? 401 : 503, "Votre session n\u2019a pas pu \xEAtre renouvel\xE9e.", renewed.status === 401);
        }
        const cookies = renewedSessionCookies(renewed, config.session);
        if (!cookies) return errorResponse(503, "La connexion partag\xE9e n\u2019est pas configur\xE9e.");
        renewedCookies = cookies;
        headers.set("Authorization", `Bearer ${renewed.session.accessToken}`);
        upstream = await send();
        if (upstream.status === 401) {
          const refused = errorResponse(401, "Votre session a expir\xE9. Veuillez vous reconnecter.", true);
          for (const cookie of renewedCookies) refused.headers.append("Set-Cookie", cookie);
          return refused;
        }
      } else {
        if (!login || !origin2) return errorResponse(503, "La connexion partag\xE9e n\u2019est pas configur\xE9e.");
        if (process.env.NODE_ENV === "production" && new URL(login).protocol !== "https:") return errorResponse(503, "La connexion partag\xE9e n\u2019est pas configur\xE9e.");
        await ((_n = upstream.body) == null ? void 0 : _n.cancel());
        const renewal = await fetch(new URL("/api/auth/refresh", login), {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json", Origin: origin2, "Sec-Fetch-Site": "same-site", Cookie: `refreshToken=${encodeURIComponent(refresh)}`, ...userAgentOf(request) },
          body: "{}",
          cache: "no-store",
          redirect: "manual",
          signal: AbortSignal.timeout(12e3)
        });
        if (renewal.status === 409) {
          await ((_o = renewal.body) == null ? void 0 : _o.cancel());
          return errorResponse(401, "La session vient d\u2019\xEAtre renouvel\xE9e par un autre onglet.", false, true);
        }
        if (!renewal.ok) return errorResponse(renewal.status === 401 ? 401 : 503, "Votre session n\u2019a pas pu \xEAtre renouvel\xE9e.", renewal.status === 401);
        const session = readSessionCookies(renewal);
        const receipt = await renewal.json();
        if (!session || typeof receipt !== "object" || receipt === null || !("message" in receipt) || typeof receipt.message !== "string") return errorResponse(502, "La r\xE9ponse de renouvellement est invalide.");
        renewedCookies = renewal.headers.getSetCookie().filter((cookie) => /^(?:accessToken|refreshToken)=/.test(cookie));
        headers.set("Authorization", `Bearer ${session.accessToken}`);
        upstream = await send();
        if (upstream.status === 401) return errorResponse(401, "Votre session a expir\xE9. Veuillez vous reconnecter.", true);
      }
    }
    const responseHeaders = new Headers();
    for (const name of responseHeaderNames) {
      const value = upstream.headers.get(name);
      if (value !== null) responseHeaders.set(name, value);
    }
    for (const cookie of renewedCookies) responseHeaders.append("Set-Cookie", cookie);
    responseHeaders.set("Cache-Control", "no-store");
    return new Response(request.method === "HEAD" || [204, 205, 304].includes(upstream.status) ? null : upstream.body, { status: upstream.status, statusText: upstream.statusText, headers: responseHeaders });
  } catch (e) {
    const response = errorResponse(502, "Le service est indisponible.");
    for (const cookie of renewedCookies) response.headers.append("Set-Cookie", cookie);
    return response;
  }
}

// src/server/logout.ts
var import_server3 = require("next/server.js");
function sessionLogoutUrl(value, domain, allowedOrigins) {
  if (typeof value !== "string" || /[\x00-\x20\x7f\\]/.test(value)) return void 0;
  try {
    const url = new URL(value), host = domain == null ? void 0 : domain.trim().replace(/^\./, "").toLowerCase();
    if (url.protocol !== "https:" || url.username || url.password || url.hash || !/^\/realms\/[^/]+\/protocol\/openid-connect\/logout$/.test(url.pathname) || !url.searchParams.get("client_id")) return void 0;
    if (!host || url.hostname !== host && !url.hostname.endsWith("." + host)) return void 0;
    if ([...url.searchParams.keys()].some((key) => !["client_id", "post_logout_redirect_uri"].includes(key) || url.searchParams.getAll(key).length !== 1)) return void 0;
    const redirect2 = url.searchParams.get("post_logout_redirect_uri");
    if (redirect2 && (!publicOrigin(redirect2) || !allowedOrigins.some((origin) => publicOrigin(origin) === publicOrigin(redirect2)))) return void 0;
    return url.href;
  } catch (e) {
    return void 0;
  }
}
function failedLogout(message, status, options) {
  const response = import_server3.NextResponse.json({ message, session_revoked: false }, { status, headers: { "Cache-Control": "no-store" } });
  clearSessionCookies(response, options);
  return response;
}
function createSessionLogoutHandler(config) {
  return async function POST(request) {
    var _a2;
    const rejected = rejectSessionMutation(request, config.allowedOrigins());
    if (rejected) return rejected;
    const { base, authApi } = sessionUpstream(config), options = config.cookieOptions();
    if (!base) return failedLogout("La d\xE9connexion est temporairement indisponible.", 503, options);
    let { access, refresh } = requestSessionTokens(request, options);
    const originalRefresh = refresh;
    const failure2 = (message, status) => failedLogout(message, status, options);
    if (authApi) return logoutFromAuthApi(request, config, base, refresh);
    if ((!validSessionToken(access) || accessCookieMaxAge(access) <= 0) && validSessionToken(refresh)) {
      const renewed = await renewUserSession(request, config);
      if ("session" in renewed) {
        access = renewed.session.accessToken;
        refresh = renewed.session.refreshToken;
      }
    }
    try {
      const upstream = await fetch(base + "/auth/logout", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json", ...(_a2 = config.trustedHeaders) == null ? void 0 : _a2.call(config, request), ...validSessionToken(access) ? { Authorization: `Bearer ${access}` } : {} },
        body: JSON.stringify(validSessionToken(refresh) ? { refresh_token: refresh } : {}),
        cache: "no-store",
        redirect: "manual",
        signal: AbortSignal.timeout(1e4)
      });
      if (upstream.status !== 200) return failure2("La d\xE9connexion n\u2019a pas abouti. Veuillez r\xE9essayer.", upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502);
      const body = await upstream.json();
      if (typeof body !== "object" || body === null || !("message" in body) || typeof body.message !== "string" || "session_revoked" in body && typeof body.session_revoked !== "boolean") {
        return failure2("La d\xE9connexion n\u2019a pas pu \xEAtre confirm\xE9e.", 502);
      }
      const logoutUrl = "logout_url" in body ? sessionLogoutUrl(body.logout_url, options.domain, config.allowedOrigins()) : void 0;
      if ("logout_url" in body && !logoutUrl) return failure2("La fermeture de la connexion unique est indisponible.", 502);
      forgetUserSession(base, originalRefresh);
      forgetUserSession(base, refresh);
      const revoked = "session_revoked" in body && body.session_revoked === true;
      const response = import_server3.NextResponse.json({ message: revoked ? "Session ferm\xE9e." : "La fermeture de la session serveur n\u2019a pas pu \xEAtre confirm\xE9e.", session_revoked: revoked, ...logoutUrl ? { logout_url: logoutUrl } : {} }, { headers: { "Cache-Control": "no-store" } });
      clearSessionCookies(response, options);
      return response;
    } catch (e) {
      return failure2("La d\xE9connexion est temporairement indisponible.", 502);
    }
  };
}
async function logoutFromAuthApi(request, config, base, refresh) {
  var _a2;
  const options = config.cookieOptions();
  const answer = (message, status) => failedLogout(message, status, options);
  let revoked = false;
  if (validSessionToken(refresh)) {
    try {
      const upstream = await fetch(base + sessionPaths(config).logout, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json", ...(_a2 = config.trustedHeaders) == null ? void 0 : _a2.call(config, request) },
        body: JSON.stringify({ refresh_token: refresh }),
        cache: "no-store",
        redirect: "manual",
        signal: AbortSignal.timeout(1e4)
      });
      if (upstream.status !== 204) return answer("La d\xE9connexion n\u2019a pas abouti. Veuillez r\xE9essayer.", upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502);
      revoked = true;
    } catch (e) {
      return answer("La d\xE9connexion est temporairement indisponible.", 502);
    }
    forgetUserSession(base, refresh);
  }
  const response = import_server3.NextResponse.json({ message: revoked ? "Session ferm\xE9e." : "La fermeture de la session serveur n\u2019a pas pu \xEAtre confirm\xE9e.", session_revoked: revoked }, { headers: { "Cache-Control": "no-store" } });
  clearSessionCookies(response, options);
  return response;
}

// src/server/session-peer.ts
function createSessionLogoutProxy(config) {
  return async function POST(request) {
    const front = publicOrigin(config.frontUrl()), login = serviceBase(config.loginUrl());
    const rejected = rejectSessionMutation(request, front ? [front] : []);
    if (rejected) return rejected;
    if (!login || process.env.NODE_ENV === "production" && new URL(login).protocol !== "https:") {
      return Response.json({ message: "La d\xE9connexion partag\xE9e n\u2019est pas configur\xE9e." }, { status: 503, headers: { "Cache-Control": "no-store" } });
    }
    const cookies = ["accessToken", "refreshToken"].flatMap((name) => {
      var _a2;
      const value = (_a2 = request.cookies.get(name)) == null ? void 0 : _a2.value;
      return validSessionToken(value) ? [`${name}=${encodeURIComponent(value)}`] : [];
    });
    try {
      const response = await fetch(new URL("/api/auth/logout", login), {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json", Origin: front, "Sec-Fetch-Site": "same-site", ...cookies.length ? { Cookie: cookies.join("; ") } : {} },
        body: "{}",
        cache: "no-store",
        redirect: "manual",
        signal: AbortSignal.timeout(12e3)
      });
      const headers = new Headers(response.headers);
      for (const name of ["content-encoding", "content-length", "transfer-encoding", "connection"]) headers.delete(name);
      headers.set("Cache-Control", "no-store");
      return new Response(response.body, { status: response.status, headers });
    } catch (e) {
      return Response.json({ message: "La d\xE9connexion est temporairement indisponible." }, { status: 502, headers: { "Cache-Control": "no-store" } });
    }
  };
}

// src/server/resume.ts
var import_server4 = require("next/server.js");
function unavailable(status) {
  const message = status === 401 ? "Votre session a expir\xE9." : status === 409 ? "La session vient d\u2019\xEAtre renouvel\xE9e par un autre onglet." : "La session est temporairement indisponible.";
  return import_server4.NextResponse.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
}
async function renewAtOwner(request, config) {
  var _a2, _b, _c, _d;
  if (config.session) {
    const renewed = await renewUserSession(request, config.session);
    if (!("session" in renewed)) return unavailable([401, 409].includes(renewed.status) ? renewed.status : 503);
    const cookies = renewedSessionCookies(renewed, config.session);
    if (!cookies) return unavailable(503);
    const receipt = import_server4.NextResponse.json({ message: "Session renouvel\xE9e." }, { headers: { "Cache-Control": "no-store" } });
    for (const cookie of cookies) receipt.headers.append("Set-Cookie", cookie);
    return receipt;
  }
  const own = publicOrigin(config.frontUrl()), login = serviceBase(config.loginUrl());
  if (process.env.NODE_ENV === "production" && !((_a2 = process.env.COOKIE_DOMAIN) == null ? void 0 : _a2.trim())) return unavailable(503);
  const token = (_b = request.cookies.get("refreshToken")) == null ? void 0 : _b.value;
  if (!own || !login || process.env.NODE_ENV === "production" && !login.startsWith("https:")) return unavailable(503);
  if (!validSessionToken(token)) return unavailable(401);
  try {
    const response = await fetch(new URL("/api/auth/refresh", login), {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json", Origin: own, "Sec-Fetch-Site": "same-site", Cookie: `refreshToken=${encodeURIComponent(token)}`, ...userAgentOf(request) },
      body: "{}",
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(12e3)
    });
    if (!response.ok) {
      await ((_c = response.body) == null ? void 0 : _c.cancel());
      return unavailable([401, 409].includes(response.status) ? response.status : 503);
    }
    const session = readSessionCookies(response);
    const body = await response.json();
    if (!session || !body || typeof body !== "object" || !("message" in body) || typeof body.message !== "string" || !body.message.trim()) return unavailable(502);
    const receipt = import_server4.NextResponse.json({ message: "Session renouvel\xE9e." }, { headers: { "Cache-Control": "no-store" } });
    setSessionCookies(receipt, session, { secure: process.env.NODE_ENV === "production", domain: ((_d = process.env.COOKIE_DOMAIN) == null ? void 0 : _d.trim()) || void 0 });
    return receipt;
  } catch (e) {
    return unavailable(503);
  }
}
function createSessionRefreshProxy(config) {
  return async (request) => {
    const rejected = rejectSessionMutation(request, [config.frontUrl()]);
    return rejected != null ? rejected : renewAtOwner(request, config);
  };
}
function localDestination(next, own) {
  const value = next != null ? next : "/";
  if (!value.startsWith("/") || value.startsWith("//") || /[\\\x00-\x20\x7f]/.test(value) || /^\/(?:api|_next)(?:\/|\?|$)/.test(value)) return null;
  const destination = new URL(value, own);
  return destination.origin !== own || /^\/(?:api|_next)(?:\/|$)/.test(destination.pathname) ? null : destination;
}
function createSessionResumeHandler(config) {
  return async (request) => {
    const own = publicOrigin(config.frontUrl());
    if (!own) return unavailable(503);
    const destination = localDestination(request.nextUrl.searchParams.get("next"), own);
    if (!destination) return unavailable(400);
    const renewed = await renewAtOwner(request, config);
    if (renewed.ok) {
      const result = import_server4.NextResponse.redirect(destination, 303);
      for (const cookie of renewed.headers.getSetCookie()) result.headers.append("Set-Cookie", cookie);
      result.headers.set("Cache-Control", "no-store");
      return result;
    }
    if (renewed.status !== 401) return renewed;
    const login = publicOrigin(config.loginUrl());
    if (!login) return unavailable(503);
    const target = new URL("/", login);
    target.searchParams.set("redirect", destination.href);
    const response = import_server4.NextResponse.redirect(target, 303);
    response.headers.set("Cache-Control", "no-store");
    return response;
  };
}

// src/server/handoff.ts
var import_server5 = require("next/server.js");
var handoffCode = /^[A-Za-z0-9_-]{16,512}$/;
function failure(status, message, retryAfter) {
  const response = import_server5.NextResponse.json({ message }, { status, headers: { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
  if (status === 429 && retryAfter && /^\d+$/.test(retryAfter)) response.headers.set("Retry-After", retryAfter);
  return response;
}
function redirect(destination) {
  const response = import_server5.NextResponse.redirect(destination, 303);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("Referrer-Policy", "no-referrer");
  return response;
}
function createSessionHandoffHandler(config) {
  return async function GET(request) {
    var _a2, _b, _c, _d, _e;
    if (request.headers.get("sec-fetch-site") !== "same-site") return failure(403, "Cette connexion doit provenir de la page de connexion Mairie360.");
    const own = publicOrigin(config.frontUrl());
    if (!own) return failure(503, "La connexion est temporairement indisponible.");
    const destination = localDestination(request.nextUrl.searchParams.get("next"), own);
    const code = (_a2 = request.nextUrl.searchParams.get("code")) != null ? _a2 : "";
    if (!destination || !handoffCode.test(code)) return failure(400, "Le lien de connexion est invalide.");
    const { base, authApi } = sessionUpstream(config.session);
    if (!base || !authApi) return failure(503, "La connexion est temporairement indisponible.");
    let upstream;
    try {
      upstream = await fetch(base + sessionPaths(config.session).exchange, {
        // The authentication service limits exchanges per client address: relay the browser's, and its device.
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json", ...userAgentOf(request), ...(_c = (_b = config.session).trustedHeaders) == null ? void 0 : _c.call(_b, request) },
        body: JSON.stringify({ code }),
        cache: "no-store",
        redirect: "manual",
        signal: AbortSignal.timeout(1e4)
      });
    } catch (e) {
      return failure(503, "La connexion est temporairement indisponible.");
    }
    if (upstream.status === 401) {
      await ((_d = upstream.body) == null ? void 0 : _d.cancel());
      const login = publicOrigin(config.loginUrl());
      if (!login) return failure(503, "La connexion est temporairement indisponible.");
      const target = new URL("/", login);
      target.searchParams.set("redirect", destination.href);
      return redirect(target);
    }
    if (upstream.status !== 200) {
      await ((_e = upstream.body) == null ? void 0 : _e.cancel());
      return upstream.status === 429 ? failure(429, "Trop de tentatives de connexion. Veuillez patienter.", upstream.headers.get("retry-after")) : failure(503, "La connexion est temporairement indisponible.");
    }
    let session;
    try {
      session = readAuthApiSession(upstream, await upstream.json());
    } catch (e) {
      session = null;
    }
    if (!session) return failure(502, "La connexion n\u2019a pas pu \xEAtre \xE9tablie.");
    const response = redirect(destination);
    setSessionCookies(response, session, config.session.cookieOptions());
    return response;
  };
}
async function requestSessionHandoff(request, config, refreshToken) {
  var _a2, _b;
  const { base, authApi } = sessionUpstream(config);
  if (!base || !authApi) return { status: 503 };
  if (!validSessionToken(refreshToken)) return { status: 401 };
  try {
    const response = await fetch(base + sessionPaths(config).handoff, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json", ...userAgentOf(request), ...(_a2 = config.trustedHeaders) == null ? void 0 : _a2.call(config, request) },
      body: JSON.stringify({ refresh_token: refreshToken }),
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(1e4)
    });
    if (response.status !== 201) {
      await ((_b = response.body) == null ? void 0 : _b.cancel());
      return { status: response.status >= 400 && response.status < 600 ? response.status : 502 };
    }
    const body = await response.json();
    const code = typeof body === "object" && body !== null && "code" in body ? body.code : void 0;
    return typeof code === "string" && handoffCode.test(code) ? { code } : { status: 502 };
  } catch (e) {
    return { status: 502 };
  }
}
function sessionHandoffUrl(frontUrl, code, next) {
  const own = publicOrigin(serviceBase(frontUrl));
  if (!own || !handoffCode.test(code)) return void 0;
  const destination = localDestination(next != null ? next : null, own);
  if (!destination) return void 0;
  const url = new URL("/api/auth/handoff", own);
  url.searchParams.set("code", code);
  url.searchParams.set("next", destination.pathname + destination.search);
  return url.href;
}

// src/kit/session-jwt.ts
var import_jose = require("jose");
var SESSION_JWT_ISSUER = "mairie360-core";
var SESSION_JWT_AUDIENCE = "mairie360";
var imported = /* @__PURE__ */ new Map();
function publicKeys(value) {
  var _a2;
  const blocks = (_a2 = (value != null ? value : "").replace(/\\n/g, "\n").match(/-----BEGIN PUBLIC KEY-----[\s\S]+?-----END PUBLIC KEY-----/g)) != null ? _a2 : [];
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SESSION_JWT_AUDIENCE,
  SESSION_JWT_ISSUER,
  accessCookieMaxAge,
  clearSessionCookies,
  createSessionHandoffHandler,
  createSessionLogoutHandler,
  createSessionLogoutProxy,
  createSessionRefreshHandler,
  createSessionRefreshProxy,
  createSessionResumeHandler,
  forgetUserSession,
  hasSessionPublicKey,
  localDestination,
  proxyPublishedBffRequest,
  readAuthApiSession,
  readSessionCookies,
  rejectSessionMutation,
  renewUserSession,
  renewedSessionCookies,
  requestSessionHandoff,
  requestSessionTokens,
  sessionCookieNames,
  sessionHandoffUrl,
  sessionLogoutUrl,
  sessionPaths,
  sessionUpstream,
  setSessionCookies,
  validSessionToken,
  verifySessionJwt
});
//# sourceMappingURL=next.cjs.map