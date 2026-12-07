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

// src/kit/browser.ts
var browser_exports = {};
__export(browser_exports, {
  createSessionFetch: () => createSessionFetch,
  sessionFetch: () => sessionFetch
});
module.exports = __toCommonJS(browser_exports);
var SUPERSEDED_REPLAY_DELAYS_MS = [300, 900, 2e3];
var settle = (delay, signal) => new Promise((resolve) => {
  const timer = setTimeout(resolve, delay);
  signal == null ? void 0 : signal.addEventListener("abort", () => {
    clearTimeout(timer);
    resolve();
  }, { once: true });
});
var isSuperseded = (response) => response.status === 401 && response.headers.get("X-Mairie360-Refresh-Superseded") === "true";
function createSessionFetch(fetcher = (...args) => fetch(...args)) {
  let flight;
  let revision = 0;
  const renew = () => {
    if (!flight) {
      const renewal = fetcher("/api/auth/refresh", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        redirect: "manual",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: "{}"
      }).then(async (result) => {
        if (!result.ok) return result;
        const body = await result.clone().json().catch(() => null);
        if (body && typeof body === "object" && "message" in body && typeof body.message === "string" && body.message.trim()) {
          revision++;
          return result;
        }
        return Response.json({ message: "La r\xE9ponse de renouvellement est invalide." }, { status: 502 });
      }).catch(() => Response.json({ message: "La session est temporairement indisponible." }, { status: 503 }));
      flight = renewal;
      void renewal.finally(() => {
        if (flight === renewal) flight = void 0;
      });
    }
    return flight;
  };
  return async (input, init) => {
    var _a, _b, _c;
    const startedAtRevision = revision;
    const replay = input instanceof Request ? new Request(input, init) : void 0;
    const signal = (_a = init == null ? void 0 : init.signal) != null ? _a : replay == null ? void 0 : replay.signal;
    const send = () => fetcher(replay ? replay.clone() : input, replay ? void 0 : init);
    const release = () => {
      var _a2;
      if (replay && !replay.bodyUsed) void ((_a2 = replay.body) == null ? void 0 : _a2.cancel().catch(() => void 0));
    };
    const awaitOtherRenewal = async (last) => {
      var _a2, _b2;
      let response2 = last;
      for (const delay of SUPERSEDED_REPLAY_DELAYS_MS) {
        await settle(delay, signal);
        signal == null ? void 0 : signal.throwIfAborted();
        response2 = await send();
        if (response2.status === 401 && !isSuperseded(response2) && response2.headers.get("X-Mairie360-Refresh-Refused") !== "true") {
          await ((_a2 = response2.body) == null ? void 0 : _a2.cancel());
          const renewed = await renew();
          signal == null ? void 0 : signal.throwIfAborted();
          if (renewed.ok) return send();
          if (renewed.status !== 409) return renewed.clone();
          response2 = Response.json({ message: "La session vient d\u2019\xEAtre renouvel\xE9e par un autre onglet." }, { status: 401, headers: { "X-Mairie360-Refresh-Superseded": "true" } });
          continue;
        }
        if (!isSuperseded(response2)) return response2;
        if (delay !== SUPERSEDED_REPLAY_DELAYS_MS.at(-1)) await ((_b2 = response2.body) == null ? void 0 : _b2.cancel());
      }
      return response2;
    };
    const response = await send();
    if (response.type === "opaqueredirect" || response.status !== 401 || (signal == null ? void 0 : signal.aborted) || response.headers.get("X-Mairie360-Refresh-Refused") === "true") {
      release();
      return response;
    }
    if (isSuperseded(response)) {
      await ((_b = response.body) == null ? void 0 : _b.cancel());
      return awaitOtherRenewal(response);
    }
    await ((_c = response.body) == null ? void 0 : _c.cancel());
    if (revision !== startedAtRevision) return fetcher(replay != null ? replay : input, replay ? void 0 : init);
    const refreshed = await renew();
    if (refreshed.status === 409 && !(signal == null ? void 0 : signal.aborted)) return awaitOtherRenewal(refreshed.clone());
    if ((signal == null ? void 0 : signal.aborted) || !refreshed.ok) {
      release();
      signal == null ? void 0 : signal.throwIfAborted();
      return refreshed.clone();
    }
    return fetcher(replay != null ? replay : input, replay ? void 0 : init);
  };
}
var sessionFetch = createSessionFetch();
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createSessionFetch,
  sessionFetch
});
//# sourceMappingURL=browser.cjs.map