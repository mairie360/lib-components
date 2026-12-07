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

// src/kit/theme.ts
var theme_exports = {};
__export(theme_exports, {
  APPEARANCE_COOKIE: () => APPEARANCE_COOKIE,
  appearanceFromSettings: () => appearanceFromSettings,
  appearancePreferenceCookie: () => appearancePreferenceCookie,
  applyConfirmedAppearance: () => applyConfirmedAppearance,
  charteTokens: () => charteTokens,
  configureAppearanceCookieDomain: () => configureAppearanceCookieDomain,
  fontFamilies: () => fontFamilies,
  isSize: () => isSize,
  isTone: () => isTone,
  motion: () => motion,
  motionVar: () => motionVar,
  parseAppearanceCookie: () => parseAppearanceCookie,
  resolveFontFamily: () => resolveFontFamily,
  safeFontFamily: () => safeFontFamily,
  scale: () => scale,
  scaleVar: () => scaleVar,
  sizes: () => sizes,
  startAppearanceSync: () => startAppearanceSync,
  tones: () => tones,
  validAppearanceCookieDomain: () => validAppearanceCookieDomain
});
module.exports = __toCommonJS(theme_exports);
var tones = ["primary", "secondary", "neutral", "success", "warning", "danger", "info"];
var sizes = ["xs", "s", "m", "l", "xl"];
var scale = {
  control: { xs: 24, s: 32, m: 40, l: 48, xl: 56 },
  icon: { xs: 12, s: 16, m: 20, l: 24, xl: 32 },
  avatar: { xs: 20, s: 24, m: 32, l: 40, xl: 56 },
  text: { xs: 12, s: 14, m: 16, l: 18, xl: 20 },
  space: { xs: 4, s: 8, m: 16, l: 24, xl: 32 },
  radius: { xs: 4, s: 6, m: 8, l: 12, xl: 16 },
  logo: { xs: 16, s: 24, m: 32, l: 48, xl: 64 }
};
var charteTokens = { primary: "var(--mairie-action-background)", onPrimary: "var(--mairie-on-action)", secondary: "var(--mairie-secondary)", text: "var(--mairie-text)", border: "var(--mairie-control-border)" };
function scaleVar(kind, size) {
  return `var(--mairie-${kind}-${size})`;
}
var motion = {
  duration: { instant: 80, fast: 150, base: 240, slow: 400 },
  easing: {
    standard: "cubic-bezier(0.2, 0, 0, 1)",
    enter: "cubic-bezier(0.05, 0.7, 0.1, 1)",
    exit: "cubic-bezier(0.3, 0, 0.8, 0.15)",
    spring: "cubic-bezier(0.34, 1.56, 0.64, 1)"
  },
  tooltipDelay: 0
};
function motionVar(kind, name) {
  return kind === "duration" ? `var(--mairie-motion-${name})` : `var(--mairie-ease-${name})`;
}
var fontFamilies = {
  system: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  geist: 'var(--font-geist-sans, "Geist"), system-ui, sans-serif',
  atkinson: 'var(--font-atkinson, "Atkinson Hyperlegible"), system-ui, sans-serif',
  lora: 'var(--font-lora, "Lora"), Georgia, "Times New Roman", serif'
};
function resolveFontFamily(value) {
  const name = value.trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(fontFamilies, name) ? fontFamilies[name] : value;
}
function isSize(value) {
  return typeof value === "string" && sizes.includes(value);
}
function isTone(value) {
  return typeof value === "string" && tones.includes(value);
}
var APPEARANCE_COOKIE = "mairie360_appearance";
var APPEARANCE_EVENT = "mairie360:appearance";
var configuredCookieDomain;
var defaults = { density: null, font_family: null };
var themes = ["light", "dark", "system", null, void 0];
function validAppearanceCookieDomain(value, hostname) {
  const domain = value == null ? void 0 : value.trim().toLowerCase().replace(/^\./, "");
  const host = hostname.toLowerCase();
  if (!domain || !/^(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z][a-z\d-]*[a-z\d]$/.test(domain)) return void 0;
  return host === domain || host.endsWith(`.${domain}`) ? domain : void 0;
}
function configureAppearanceCookieDomain(value) {
  configuredCookieDomain = value;
}
function safeFontFamily(value) {
  if (typeof value !== "string" || value.length > 128 || !value.trim()) return void 0;
  const family = value.trim();
  return family.split(",").every((part) => /^(?:[A-Za-z][A-Za-z\d _-]*|"[A-Za-z][A-Za-z\d _-]*"|'[A-Za-z][A-Za-z\d _-]*')$/.test(part.trim())) ? family : void 0;
}
function appearanceFromSettings(value) {
  var _a;
  if (!value || typeof value !== "object" || Array.isArray(value)) return void 0;
  const record = value;
  if (!themes.includes(record.theme)) return void 0;
  return {
    density: ["compact", "normal", "comfortable"].includes(record.density) ? record.density : null,
    font_family: (_a = safeFontFamily(record.font_family)) != null ? _a : null
  };
}
function parseAppearanceCookie(cookie) {
  if (!cookie) return void 0;
  const matches = cookie.includes("=") ? cookie.split(";").map((part) => part.trim()).filter((part) => part.startsWith(`${APPEARANCE_COOKIE}=`)) : [`${APPEARANCE_COOKIE}=${cookie}`];
  if (matches.length !== 1 || matches[0].length > 2048) return void 0;
  try {
    const raw = JSON.parse(decodeURIComponent(matches[0].slice(APPEARANCE_COOKIE.length + 1)));
    const keys = raw && Object.keys(raw).sort().join(",");
    if (!raw || !(raw.v === 2 && keys === "density,font_family,v" || raw.v === 1 && keys === "density,font_family,theme,v")) return void 0;
    const appearance = appearanceFromSettings(raw);
    if (!appearance || appearance.density !== raw.density || appearance.font_family !== raw.font_family) return void 0;
    return appearance;
  } catch (e) {
    return void 0;
  }
}
function appearancePreferenceCookie(value, hostname, protocol, domain = configuredCookieDomain) {
  const appearance = appearanceFromSettings(value);
  if (!appearance) return "";
  const parent = validAppearanceCookieDomain(domain, hostname);
  return `${APPEARANCE_COOKIE}=${encodeURIComponent(JSON.stringify({ v: 2, density: appearance.density, font_family: appearance.font_family }))}; Path=/; Max-Age=31536000; SameSite=Lax${parent ? `; Domain=${parent}` : ""}${protocol === "https:" ? "; Secure" : ""}`;
}
function environment(options) {
  var _a, _b;
  return { document: (_a = options.document) != null ? _a : typeof document !== "undefined" ? document : void 0, window: (_b = options.window) != null ? _b : typeof window !== "undefined" ? window : void 0 };
}
function cachedAppearance(document2) {
  try {
    return { readable: true, value: parseAppearanceCookie(document2.cookie) };
  } catch (e) {
    return { readable: false };
  }
}
function renderAppearance(appearance, document2) {
  var _a;
  const root = document2.documentElement;
  root.dataset.theme = "light";
  root.dataset.appearanceMode = "light";
  root.dataset.density = (_a = appearance.density) != null ? _a : "normal";
  root.style.colorScheme = "light";
  if (appearance.font_family) root.style.setProperty("--mairie-user-font", resolveFontFamily(appearance.font_family));
  else root.style.removeProperty("--mairie-user-font");
}
function applyConfirmedAppearance(value, options = {}) {
  var _a;
  const appearance = appearanceFromSettings(value);
  const env = environment(options);
  if (!appearance || !env.document || !env.window) return false;
  renderAppearance(appearance, env.document);
  try {
    env.document.cookie = appearancePreferenceCookie(appearance, env.window.location.hostname, env.window.location.protocol, (_a = options.cookieDomain) != null ? _a : configuredCookieDomain);
  } catch (e) {
  }
  env.window.dispatchEvent(new CustomEvent(APPEARANCE_EVENT, { detail: appearance }));
  return true;
}
function startAppearanceSync(options = {}) {
  var _a, _b;
  const env = environment(options);
  if (!env.document || !env.window) return () => void 0;
  const document2 = env.document;
  const window2 = env.window;
  let observed = cachedAppearance(document2);
  let current = (_b = (_a = appearanceFromSettings(options.appearance)) != null ? _a : observed.value) != null ? _b : defaults;
  const render = () => renderAppearance(current, document2);
  const refresh = () => {
    var _a2;
    const next = cachedAppearance(document2);
    if (next.readable) {
      if (JSON.stringify(next.value) !== JSON.stringify(observed.value)) current = (_a2 = next.value) != null ? _a2 : defaults;
      observed = next;
    }
    render();
  };
  const visible = () => {
    if (document2.visibilityState === "visible") refresh();
  };
  const receive = (event) => {
    const appearance = appearanceFromSettings(event.detail);
    if (appearance) {
      current = appearance;
      render();
    }
  };
  render();
  window2.addEventListener("focus", refresh);
  window2.addEventListener("pageshow", refresh);
  window2.addEventListener(APPEARANCE_EVENT, receive);
  document2.addEventListener("visibilitychange", visible);
  return () => {
    window2.removeEventListener("focus", refresh);
    window2.removeEventListener("pageshow", refresh);
    window2.removeEventListener(APPEARANCE_EVENT, receive);
    document2.removeEventListener("visibilitychange", visible);
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  APPEARANCE_COOKIE,
  appearanceFromSettings,
  appearancePreferenceCookie,
  applyConfirmedAppearance,
  charteTokens,
  configureAppearanceCookieDomain,
  fontFamilies,
  isSize,
  isTone,
  motion,
  motionVar,
  parseAppearanceCookie,
  resolveFontFamily,
  safeFontFamily,
  scale,
  scaleVar,
  sizes,
  startAppearanceSync,
  tones,
  validAppearanceCookieDomain
});
//# sourceMappingURL=theme.cjs.map