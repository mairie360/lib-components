"use strict";Object.defineProperty(exports, "__esModule", {value: true}); function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }"use client";




















var _chunkMEZZDBCOcjs = require('./chunk-MEZZDBCO.cjs');

// src/components/Footer/Footer.tsx
var _react = require('react'); var _react2 = _interopRequireDefault(_react);
var _jsxruntime = require('react/jsx-runtime');
var Footer = ({
  productName = "Mairie360",
  year = (/* @__PURE__ */ new Date()).getFullYear(),
  version,
  links = [],
  legalLinks,
  variant = "horizontal",
  className = ""
}) => {
  const actionableLinks = [
    ...links,
    ...legalLinks ? [
      { label: "Mentions l\xE9gales", href: legalLinks.legalNotice },
      { label: "Politique de confidentialit\xE9", href: legalLinks.privacyPolicy }
    ] : []
  ].filter((link) => Boolean(link.href || link.onClick));
  const isSidebar = variant === "sidebar";
  const FooterContainer = isSidebar ? "div" : "footer";
  const renderLink = (link) => {
    const className2 = isSidebar ? "rounded-sm text-xs font-medium text-[var(--mairie-navigation-text)] transition-colors hover:text-[var(--mairie-navigation-active-text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-navigation-text)]" : "text-sm font-medium text-[var(--mairie-muted)] transition-colors hover:text-[var(--mairie-text)] hover:underline hover:underline-offset-[3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-text)] rounded-sm";
    if (link.href) {
      return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "a", { href: link.href, className: className2, children: link.label });
    }
    return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "button", { type: "button", className: className2, onClick: link.onClick, children: link.label });
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    FooterContainer,
    {
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Footer"),
      role: isSidebar ? void 0 : "contentinfo",
      className: `${isSidebar ? "flex w-full flex-col items-center gap-3 border-t border-[var(--mairie-navigation-border)] bg-transparent px-4 py-5 text-[var(--mairie-navigation-text)]" : "flex min-h-16 w-full flex-col gap-3 border-t border-[var(--mairie-shell-bar-border)] bg-[var(--mairie-shell-bar-background)] px-6 py-4 text-[var(--mairie-muted)] sm:flex-row sm:items-center sm:justify-between sm:gap-6"} ${className}`,
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: isSidebar ? "flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-xs" : "flex flex-wrap items-center gap-x-4 gap-y-2 text-sm", children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: `\xA9 ${year} ${productName}` }),
          version && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: isSidebar ? "text-[var(--mairie-navigation-text)]" : "text-[var(--mairie-muted)]", "aria-hidden": "true", children: "\u2022" }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { children: `Version ${version}` })
          ] })
        ] }),
        actionableLinks.length > 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "nav", { "aria-label": "Liens du pied de page", className: `flex flex-wrap items-center gap-y-2 ${isSidebar ? "justify-center gap-x-2" : "gap-x-4"}`, children: actionableLinks.map((link, index) => /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _react2.default.Fragment, { children: [
          index > 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: isSidebar ? "text-[var(--mairie-navigation-text)]" : "text-[var(--mairie-muted)]", "aria-hidden": "true", children: "\u2022" }),
          renderLink(link)
        ] }, `${link.label}-${index}`)) })
      ]
    }
  );
};

// src/components/Sidebar/Sidebar.tsx









var _lucidereact = require('lucide-react');

function navigationCount(item) {
  var _a;
  if (typeof item.count === "number" && Number.isFinite(item.count) && item.count > 0) return item.count;
  const badge = (_a = item.badge) == null ? void 0 : _a.trim();
  return badge && /^\d+$/.test(badge) && Number(badge) > 0 ? Number(badge) : void 0;
}
function navigationLabel(item) {
  const count = navigationCount(item);
  if (count === void 0) return item.label;
  return `${item.label} ${_chunkMEZZDBCOcjs.counterText.call(void 0, count)} \xE0 traiter`;
}
var defaultSidebarItems = [
  { id: "dashboard", label: "Tableau de bord", icon: _lucidereact.LayoutDashboard },
  { id: "projects", label: "Projets", icon: _lucidereact.Briefcase },
  { id: "calendar", label: "Calendrier", icon: _lucidereact.Calendar },
  { id: "messages", label: "Messagerie", icon: _lucidereact.MessageSquare },
  { id: "training", label: "E-learning", icon: _lucidereact.GraduationCap },
  { id: "admin", label: "Administration", icon: _lucidereact.Shield, adminOnly: true },
  { id: "settings", label: "Param\xE8tres", icon: _lucidereact.Settings }
];
var Sidebar = ({
  activeItem = "dashboard",
  isAdmin = false,
  items = defaultSidebarItems,
  onItemSelect,
  brandLabel,
  brandLogoSrc = _chunkMEZZDBCOcjs.mairie360LogoSrc,
  brandLogoAlt = "Logo Mairie360",
  brandInitial = "M",
  footer,
  className = ""
}) => {
  const [logoError, setLogoError] = _react2.default.useState(false);
  const visibleItems = items.filter((item) => !item.adminOnly || isAdmin);
  const shouldShowLogo = Boolean(brandLogoSrc && !logoError);
  _react2.default.useEffect(() => {
    setLogoError(false);
  }, [brandLogoSrc]);
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "aside",
    {
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Sidebar"),
      "aria-label": "Navigation principale",
      className: `flex min-h-screen w-[260px] flex-col border-r border-[var(--mairie-shell-border)] bg-[var(--mairie-shell-background)] text-[var(--mairie-navigation-text)] ${className}`,
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex h-16 shrink-0 items-center gap-2.5 px-3", children: [
          shouldShowLogo ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "img",
            {
              src: brandLogoSrc,
              alt: brandLogoAlt,
              className: "h-12 w-auto shrink-0 object-contain",
              onError: () => setLogoError(true)
            }
          ) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--mairie-action-background)] text-sm font-semibold text-[var(--mairie-on-action)] shadow-[var(--mairie-shadow)]", children: brandInitial }),
          (brandLabel == null ? void 0 : brandLabel.trim()) ? /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex min-w-0 flex-col border-l border-[var(--mairie-navigation-border)] pl-2.5 leading-tight", children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "text-xs text-[var(--mairie-navigation-text)]", children: "Commune de" }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "break-words text-base font-semibold text-[var(--mairie-navigation-text)]", children: brandLabel })
          ] }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "text-lg font-semibold tracking-normal text-[var(--mairie-navigation-text)]", children: "Mairie360" })
        ] }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "nav", { className: "flex min-h-0 flex-1 flex-col items-stretch gap-2 overflow-y-auto overflow-x-hidden px-3 pb-6 pt-3", "aria-label": "Menu principal", children: visibleItems.map((item) => {
          var _a;
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          const count = navigationCount(item);
          const appearance = isActive ? "bg-[var(--mairie-navigation-active-background)] text-[var(--mairie-navigation-active-text)] font-semibold" : "text-[var(--mairie-navigation-text)] hover:bg-[var(--mairie-navigation-hover-background)] hover:text-[var(--mairie-navigation-active-text)]";
          return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
            "button",
            {
              type: "button",
              "aria-current": isActive ? "page" : void 0,
              "aria-label": count === void 0 ? void 0 : navigationLabel(item),
              "data-nav-anim": (_a = item.animation) != null ? _a : item.id,
              className: `relative flex h-[42px] w-full shrink-0 items-center gap-3 rounded-md border border-transparent pl-3 pr-3.5 text-left text-base transition-colors ${appearance}`,
              onClick: () => onItemSelect == null ? void 0 : onItemSelect(item),
              children: [
                isActive && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", "data-nav-indicator": true, className: "absolute -left-[13px] bottom-2.5 top-2.5 w-[3px] rounded-r-[3px] bg-[var(--mairie-navigation-active-indicator)]" }),
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { "aria-hidden": "true", className: "mairie-nav-icon h-5 w-5 shrink-0", strokeWidth: 1.9 }),
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "min-w-0 truncate", children: item.label }),
                count !== void 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Counter, { value: count, className: "ml-auto" })
              ]
            },
            item.id
          );
        }) }),
        footer && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "shrink-0", children: footer })
      ]
    }
  );
};

// src/components/DesktopNavigation/DesktopNavigation.tsx


function safeDestination(value) {
  const href = value == null ? void 0 : value.trim();
  if (!href || href.startsWith("//") || href.includes("\\")) return void 0;
  if (/^https?:\/\//i.test(href)) {
    try {
      const url = new URL(href);
      return url.username || url.password ? void 0 : href;
    } catch (e) {
      return void 0;
    }
  }
  return /^[a-z][a-z\d+.-]*:/i.test(href) ? void 0 : href;
}
function DesktopNavigation({ activeItem = "dashboard", isAdmin = false, hrefs, onNavigate, onPageChange, sidebarProps, onCollapsedChange, inactive = false }) {
  var _a, _b, _c, _d;
  const [hovered, setHovered] = _react.useState.call(void 0, false);
  const [focused, setFocused] = _react.useState.call(void 0, false);
  const [logoFailed, setLogoFailed] = _react.useState.call(void 0, false);
  const asideRef = _react.useRef.call(void 0, null);
  const pointerPressed = _react.useRef.call(void 0, false);
  const expanded = !inactive && (hovered || focused);
  const items = ((_a = sidebarProps == null ? void 0 : sidebarProps.items) != null ? _a : defaultSidebarItems).filter((item) => (!item.adminOnly || isAdmin) && (safeDestination(hrefs[item.id]) || onPageChange));
  _react.useEffect.call(void 0, () => {
    onCollapsedChange(!expanded);
  }, [expanded, onCollapsedChange]);
  _react.useEffect.call(void 0, () => {
    setLogoFailed(false);
  }, [sidebarProps == null ? void 0 : sidebarProps.brandLogoSrc]);
  const navigate = (item) => {
    var _a2;
    (_a2 = sidebarProps == null ? void 0 : sidebarProps.onItemSelect) == null ? void 0 : _a2.call(sidebarProps, item);
    const href = safeDestination(hrefs[item.id]);
    if (href) {
      if (/^https?:\/\//i.test(href)) window.location.assign(href);
      else if (onNavigate) onNavigate(href, item.id);
      else window.location.assign(href);
    } else onPageChange == null ? void 0 : onPageChange(item.id);
  };
  const leaveFocus = (event) => {
    var _a2;
    if (!((_a2 = asideRef.current) == null ? void 0 : _a2.contains(event.relatedTarget))) setFocused(false);
  };
  const logo = (sidebarProps == null ? void 0 : sidebarProps.brandLogoSrc) === void 0 ? _chunkMEZZDBCOcjs.mairie360LogoSrc : sidebarProps.brandLogoSrc;
  const brandLabel = (_b = sidebarProps == null ? void 0 : sidebarProps.brandLabel) == null ? void 0 : _b.trim();
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "aside",
    {
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "DesktopNavigation"),
      ref: asideRef,
      className: "app-desktop-navigation",
      "aria-label": "Navigation principale",
      "data-expanded": expanded,
      inert: inactive,
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      onPointerDownCapture: () => {
        pointerPressed.current = true;
      },
      onMouseDownCapture: () => {
        pointerPressed.current = true;
      },
      onKeyDownCapture: () => {
        pointerPressed.current = false;
        setFocused(true);
      },
      onFocus: () => {
        setFocused(!pointerPressed.current);
        pointerPressed.current = false;
      },
      onBlur: leaveFocus,
      children: [
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "app-navigation-brand", children: [
          logo && !logoFailed ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "img", { className: "app-navigation-logo", src: logo, alt: (_c = sidebarProps == null ? void 0 : sidebarProps.brandLogoAlt) != null ? _c : "Logo Mairie360", onError: () => setLogoFailed(true) }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "app-navigation-initial", children: (_d = sidebarProps == null ? void 0 : sidebarProps.brandInitial) != null ? _d : "M" }),
          brandLabel && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "app-navigation-commune", children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "app-navigation-commune-caption", children: "Commune de" }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "app-navigation-commune-name", children: brandLabel })
          ] })
        ] }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "nav", { "aria-label": "Menu principal", children: items.map((item, index) => {
          var _a2;
          const Icon = item.icon;
          const sectionStart = (item.id === "admin" || item.id === "settings") && index > 0 && items[index - 1].id !== "admin";
          const count = navigationCount(item);
          return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "button", { type: "button", "aria-label": navigationLabel(item), "aria-current": activeItem === item.id ? "page" : void 0, "data-admin": item.id === "admin", "data-section-start": sectionStart || void 0, "data-nav-anim": (_a2 = item.animation) != null ? _a2 : item.id, onClick: () => navigate(item), children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Icon, { "aria-hidden": "true", size: 20, className: "mairie-nav-icon" }),
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "app-navigation-label", children: item.label }),
            count !== void 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Counter, { value: count, className: "app-navigation-badge" })
          ] }, item.id);
        }) })
      ]
    }
  );
}

// src/utils/sidebar-preference.ts
var SIDEBAR_COOKIE = "mairie360_sidebar";
var COLLAPSED = "v1:collapsed";
var EXPANDED = "v1:expanded";
var configuredDomain;
function validSidebarCookieDomain(value, hostname) {
  const domain = value == null ? void 0 : value.trim().toLowerCase().replace(/^\./, "");
  const host = hostname.toLowerCase();
  if (!domain || !/^(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z][a-z\d-]*[a-z\d]$/.test(domain)) return void 0;
  return host === domain || host.endsWith(`.${domain}`) ? domain : void 0;
}
function configureSidebarCookieDomain(value) {
  configuredDomain = value;
}
function readSidebarPreference(cookie) {
  var _a;
  const value = (_a = cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${SIDEBAR_COOKIE}=`))) == null ? void 0 : _a.slice(SIDEBAR_COOKIE.length + 1);
  return value === COLLAPSED;
}
function sidebarPreferenceCookie(collapsed, hostname, protocol, domain = configuredDomain) {
  const parent = validSidebarCookieDomain(domain, hostname);
  return `${SIDEBAR_COOKIE}=${collapsed ? COLLAPSED : EXPANDED}; Path=/; Max-Age=31536000; SameSite=Lax${parent ? `; Domain=${parent}` : ""}${protocol === "https:" ? "; Secure" : ""}`;
}

// src/components/Header/components/HeaderSearch/global-search.ts
var GLOBAL_SEARCH_MIN_LENGTH = 2;
var GLOBAL_SEARCH_MAX_LENGTH = 100;
var GLOBAL_SEARCH_DEBOUNCE_MS = 250;
var globalSearchModuleLabels = {
  agents: "Agents",
  projects: "Projets",
  calendar: "Calendrier",
  messages: "Messagerie",
  elearning: "E-learning"
};
var globalSearchDestinations = {
  agents: "admin",
  projects: "projects",
  calendar: "calendar",
  messages: "messages",
  elearning: "training"
};
var modules = Object.keys(globalSearchModuleLabels);
var kinds = ["agent", "project", "task", "event", "conversation", "message", "course"];
function isGlobalSearchTerm(query) {
  const term = query.trim();
  return term.length >= GLOBAL_SEARCH_MIN_LENGTH && term.length <= GLOBAL_SEARCH_MAX_LENGTH;
}
var isOptional = (value, check) => value === void 0 || value === null || check(value);
var isItem = (value) => {
  const item = value;
  return Boolean(item) && typeof item === "object" && kinds.includes(item.kind) && Number.isInteger(item.id) && typeof item.title === "string" && isOptional(item.excerpt, (excerpt) => typeof excerpt === "string") && isOptional(item.parent_id, (parent) => Number.isInteger(parent)) && isOptional(item.updated_at, (date) => typeof date === "string");
};
function parseGlobalSearchResult(body) {
  const value = body;
  if (!value || !Array.isArray(value.groups) || !Array.isArray(value.unavailable)) throw new Error("Unexpected search answer");
  return {
    groups: value.groups.filter((group) => Boolean(group) && modules.includes(group.module) && Array.isArray(group.items)).map((group) => ({ module: group.module, items: group.items.filter(isItem) })).filter((group) => group.items.length > 0),
    unavailable: value.unavailable.filter((module) => modules.includes(module))
  };
}
function createBffSearchSource({ path = "/search", limit, fetch: fetchImpl } = {}) {
  return async (query, signal) => {
    const params = new URLSearchParams({ q: query.trim() });
    if (limit !== void 0) params.set("limit", String(limit));
    const response = await (fetchImpl != null ? fetchImpl : fetch)(`${path}?${params}`, {
      signal,
      credentials: "same-origin",
      headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error(`Search failed with status ${response.status}`);
    return parseGlobalSearchResult(await response.json());
  };
}
var isAbsoluteWebUrl = (href) => /^https?:\/\//i.test(href);
var isSafeRelativeUrl = (href) => !href.startsWith("//") && !href.includes("\\") && !/^[a-z][a-z\d+.-]*:/i.test(href);
function localDay(value) {
  const date = value ? new Date(value) : void 0;
  if (!date || Number.isNaN(date.getTime())) return void 0;
  const pad = (part) => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
var targetParams = ["user", "project", "task", "date", "event", "conversation", "message", "course"];
function resultParams(item) {
  const id = String(item.id);
  const parent = item.parent_id == null ? [] : [String(item.parent_id)];
  switch (item.kind) {
    case "agent":
      return [["user", id]];
    case "project":
      return [["project", id]];
    case "task":
      return [...parent.map((value) => ["project", value]), ["task", id]];
    case "event": {
      const day = localDay(item.updated_at);
      return [...day ? [["date", day]] : [], ["event", id]];
    }
    case "conversation":
      return [["conversation", id]];
    case "message":
      return [...parent.map((value) => ["conversation", value]), ["message", id]];
    case "course":
      return [["course", id]];
  }
}
function globalSearchHref(item, module, hrefs) {
  var _a;
  const base = (_a = hrefs[globalSearchDestinations[module]]) == null ? void 0 : _a.trim();
  if (!base || !(isAbsoluteWebUrl(base) || isSafeRelativeUrl(base))) return void 0;
  const hashAt = base.indexOf("#");
  const withoutHash = hashAt < 0 ? base : base.slice(0, hashAt);
  const hash = hashAt < 0 ? "" : base.slice(hashAt);
  const queryAt = withoutHash.indexOf("?");
  const path = queryAt < 0 ? withoutHash : withoutHash.slice(0, queryAt);
  const params = new URLSearchParams(queryAt < 0 ? "" : withoutHash.slice(queryAt + 1));
  for (const key of targetParams) params.delete(key);
  for (const [key, value] of resultParams(item)) params.set(key, value);
  return `${path}?${params}${hash}`;
}
var dayFormat = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long" });
function globalSearchDetail(item) {
  var _a;
  const date = item.updated_at ? new Date(item.updated_at) : void 0;
  const kind = {
    agent: void 0,
    project: "Projet",
    task: "T\xE2che",
    event: date && !Number.isNaN(date.getTime()) ? `\xC9v\xE9nement \xB7 ${dayFormat.format(date)}` : "\xC9v\xE9nement",
    conversation: "Conversation",
    message: "Message",
    course: void 0
  };
  return [kind[item.kind], (_a = item.excerpt) == null ? void 0 : _a.trim()].filter(Boolean).join(" \xB7 ");
}

// src/components/Header/Header.tsx











// src/components/Header/components/HeaderSearch/HeaderSearch.tsx



var plural = (count, one, many) => `${count} ${count === 1 ? one : many}`;
function headerSearchAnnouncement(status, result) {
  if (status === "loading") return "Recherche en cours\u2026";
  if (status === "error") return "La recherche est indisponible pour le moment.";
  if (status !== "done" || !result) return "";
  const count = result.groups.reduce((total, group) => total + group.items.length, 0);
  const found = count === 0 ? "Aucun r\xE9sultat" : plural(count, "r\xE9sultat", "r\xE9sultats");
  const missing = result.unavailable.map((module) => globalSearchModuleLabels[module]);
  return missing.length ? `${found}. ${missing.join(", ")} ${missing.length === 1 ? "ne r\xE9pond" : "ne r\xE9pondent"} pas.` : `${found}.`;
}
var unavailableText = (modules2) => {
  const names = modules2.map((module) => globalSearchModuleLabels[module]);
  const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} et ${names[names.length - 1]}` : names[0];
  return names.length > 1 ? `${list} ne r\xE9pondent pas : leurs r\xE9sultats ne sont pas affich\xE9s.` : `${list} ne r\xE9pond pas : ses r\xE9sultats ne sont pas affich\xE9s.`;
};
var defaultNavigate = (href) => {
  window.location.assign(href);
};
function HeaderSearch({ label, placeholder, value, onChange, onSearch, scopeLabel, searchSource, resultHref, onNavigate = defaultNavigate }) {
  var _a;
  const [ownQuery, setOwnQuery] = _react2.default.useState("");
  const query = value != null ? value : ownQuery;
  const inputRef = _react2.default.useRef(null);
  const baseId = _react2.default.useId();
  const listId = `${baseId}-results`;
  const [answer, setAnswer] = _react2.default.useState();
  const [open, setOpen] = _react2.default.useState(false);
  const [activeState, setActiveState] = _react2.default.useState({ term: "", index: -1 });
  const update = (next) => {
    setActiveState({ term: "", index: -1 });
    if (value === void 0) setOwnQuery(next);
    onChange == null ? void 0 : onChange(next);
  };
  const clear = () => {
    var _a2;
    update("");
    setOpen(false);
    (_a2 = inputRef.current) == null ? void 0 : _a2.focus();
  };
  const global = Boolean(searchSource);
  const term = query.trim();
  const searchable = global && isGlobalSearchTerm(query);
  const status = !searchable ? "idle" : (answer == null ? void 0 : answer.term) === term ? answer.status : "loading";
  const result = status === "done" ? answer == null ? void 0 : answer.result : void 0;
  const active = activeState.term === term ? activeState.index : -1;
  const setActive = (update2) => setActiveState({ term, index: update2(active) });
  _react2.default.useEffect(() => {
    if (!searchSource || !searchable) return void 0;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      searchSource(term, controller.signal).then(
        (found) => {
          if (!controller.signal.aborted) setAnswer({ term, status: "done", result: found });
        },
        () => {
          if (!controller.signal.aborted) setAnswer({ term, status: "error" });
        }
      );
    }, GLOBAL_SEARCH_DEBOUNCE_MS);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [searchSource, searchable, term]);
  const options = [];
  if (searchable && onSearch) options.push({ type: "scope", id: `${baseId}-scope` });
  if (status === "done" && result) {
    for (const group of result.groups) {
      group.items.forEach((item, index) => options.push({
        type: "result",
        id: `${baseId}-${group.module}-${index}`,
        item,
        module: group.module,
        href: resultHref == null ? void 0 : resultHref(item, group.module)
      }));
    }
  }
  const expanded = global && open && searchable;
  const activeOption = expanded && active >= 0 ? options[active] : void 0;
  const activeId = activeOption == null ? void 0 : activeOption.id;
  _react2.default.useEffect(() => {
    var _a2, _b;
    if (activeId) (_b = (_a2 = document.getElementById(activeId)) == null ? void 0 : _a2.scrollIntoView) == null ? void 0 : _b.call(_a2, { block: "nearest" });
  }, [activeId]);
  const choose = (option) => {
    var _a2;
    if (option.type === "result" && !option.href) return;
    setOpen(false);
    (_a2 = inputRef.current) == null ? void 0 : _a2.focus();
    if (option.type === "scope") onSearch == null ? void 0 : onSearch(query);
    else onNavigate(option.href);
  };
  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      if (expanded) {
        event.preventDefault();
        setOpen(false);
        setActive(() => -1);
        return;
      }
      if (query) {
        event.preventDefault();
        update("");
      }
      return;
    }
    if (!global || !searchable) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      if (!options.length) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((current) => current < 0 ? step > 0 ? 0 : options.length - 1 : (current + step + options.length) % options.length);
      return;
    }
    if (event.key === "Enter" && activeOption) {
      event.preventDefault();
      choose(activeOption);
    }
  };
  const renderOption = (option) => {
    const selected = (activeOption == null ? void 0 : activeOption.id) === option.id;
    const detail = globalSearchDetail(option.item);
    return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
      "li",
      {
        id: option.id,
        role: "option",
        "aria-selected": selected,
        "aria-disabled": option.href ? void 0 : true,
        "data-href": option.href,
        onMouseDown: (event) => event.preventDefault(),
        onClick: () => choose(option),
        className: `flex flex-col rounded-md px-3 py-2 ${option.href ? "cursor-pointer hover:bg-[var(--mairie-accent-surface)]" : "cursor-default"} ${selected ? "bg-[var(--mairie-accent-surface)]" : ""}`,
        children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Text, { size: "s", weight: "medium", truncate: true, children: option.item.title }),
          detail && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Caption, { truncate: true, children: detail })
        ]
      },
      option.id
    );
  };
  const scope = ((_a = options[0]) == null ? void 0 : _a.type) === "scope" ? options[0] : void 0;
  const groups = status === "done" && result ? result.groups : [];
  const empty = status === "done" && result && groups.length === 0;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
    "form",
    {
      role: "search",
      "aria-label": label,
      className: "relative min-w-0",
      onSubmit: (event) => {
        event.preventDefault();
        setOpen(false);
        onSearch == null ? void 0 : onSearch(query);
      },
      onBlur: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      },
      children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _lucidereact.Search, { "aria-hidden": "true", className: "absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--mairie-muted)]" }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "input",
          {
            ref: inputRef,
            type: "search",
            role: global ? "combobox" : void 0,
            "aria-label": label,
            "aria-autocomplete": global ? "list" : void 0,
            "aria-expanded": global ? expanded : void 0,
            "aria-controls": global ? listId : void 0,
            "aria-activedescendant": activeOption == null ? void 0 : activeOption.id,
            autoComplete: global ? "off" : void 0,
            maxLength: global ? 100 : void 0,
            placeholder,
            value: query,
            onChange: (event) => {
              update(event.target.value);
              setOpen(true);
            },
            onFocus: () => setOpen(true),
            onKeyDown,
            className: "h-9 w-40 rounded-md border border-[var(--mairie-border)] bg-[var(--mairie-surface-raised)] pl-10 pr-9 text-sm text-[var(--mairie-text)] shadow-none outline-none transition-colors placeholder:text-[var(--mairie-muted)] focus:border-[var(--mairie-accent)] focus:ring-2 focus:ring-[var(--mairie-accent)]/15 sm:w-64 [&::-webkit-search-cancel-button]:hidden"
          }
        ),
        query && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "button",
          {
            type: "button",
            "aria-label": "Effacer la recherche",
            onClick: clear,
            className: "absolute right-1.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-[var(--mairie-muted)] hover:bg-[var(--mairie-surface)] hover:text-[var(--mairie-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mairie-accent)]",
            children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _lucidereact.X, { "aria-hidden": "true", className: "h-3.5 w-3.5" })
          }
        ),
        global && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "p", { role: "status", className: "sr-only", children: expanded ? headerSearchAnnouncement(status, result) : "" }),
        global && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          "div",
          {
            "data-header-search-popover": true,
            hidden: !expanded,
            className: "absolute left-0 top-full z-40 mt-1.5 w-[min(26rem,calc(100vw-2rem))] rounded-lg border border-[var(--mairie-border)] bg-[var(--mairie-surface)] p-2 shadow-lg",
            children: [
              /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "ul", { id: listId, role: "listbox", "aria-label": `R\xE9sultats de recherche pour \xAB ${term} \xBB`, className: "m-0 flex max-h-[min(28rem,70vh)] list-none flex-col gap-1 overflow-y-auto p-0", children: [
                scope && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                  "li",
                  {
                    id: scope.id,
                    role: "option",
                    "aria-selected": (activeOption == null ? void 0 : activeOption.id) === scope.id,
                    onMouseDown: (event) => event.preventDefault(),
                    onClick: () => choose(scope),
                    className: `cursor-pointer rounded-md px-3 py-2 hover:bg-[var(--mairie-accent-surface)] ${(activeOption == null ? void 0 : activeOption.id) === scope.id ? "bg-[var(--mairie-accent-surface)]" : ""}`,
                    children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Text, { size: "s", weight: "medium", tone: "primary", children: `Rechercher \xAB ${term} \xBB dans ${(scopeLabel == null ? void 0 : scopeLabel.trim()) || "ce module"}` })
                  }
                ),
                groups.map((group) => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { role: "presentation", className: "flex flex-col py-1", children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "ul", { role: "group", "aria-labelledby": `${baseId}-${group.module}-label`, className: "m-0 flex list-none flex-col gap-0.5 p-0", children: [
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "li", { role: "presentation", className: "px-3 py-1", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Overline, { id: `${baseId}-${group.module}-label`, children: globalSearchModuleLabels[group.module] }) }),
                  options.filter((option) => option.type === "result" && option.module === group.module).map(renderOption)
                ] }) }, group.module))
              ] }),
              status === "loading" && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "px-3 py-3", children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Text, { size: "s", tone: "muted", children: "Recherche en cours\u2026" }) }),
              empty && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex flex-col gap-0.5 px-3 py-3", children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Text, { size: "s", weight: "medium", children: `Aucun r\xE9sultat pour \xAB ${term} \xBB` }),
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Caption, { children: "V\xE9rifiez l\u2019orthographe ou essayez un autre terme." })
              ] }),
              status === "done" && result && result.unavailable.length > 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Alert, { role: "note", tone: "warning", size: "s", title: unavailableText(result.unavailable), className: "mt-1" }),
              status === "error" && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Alert, { role: "note", tone: "danger", size: "s", title: "La recherche est indisponible pour le moment. R\xE9essayez dans un instant." })
            ]
          }
        )
      ]
    }
  );
}

// src/components/Header/Header.tsx

var roleLabels = {
  admin: "Administrateur",
  administrateur: "Administrateur",
  administrator: "Administrateur",
  responsable: "Responsable",
  manager: "Responsable",
  maire: "Maire",
  mayor: "Maire",
  user: "Utilisateur",
  utilisateur: "Utilisateur",
  guest: "Invit\xE9",
  invite: "Invit\xE9"
};
var normalizeRole = (role) => (role == null ? void 0 : role.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase().replace(/[\s_-]+/g, "").replace(/^role/, "")) || "";
var getDisplayName = (user) => {
  var _a, _b;
  const explicitName = (_a = user == null ? void 0 : user.name) == null ? void 0 : _a.trim();
  if (explicitName) return explicitName;
  const structuredName = [user == null ? void 0 : user.first_name, user == null ? void 0 : user.last_name].map((part) => part == null ? void 0 : part.trim()).filter(Boolean).join(" ");
  return structuredName || ((_b = user == null ? void 0 : user.email) == null ? void 0 : _b.trim()) || "Utilisateur";
};
var getInitials = (displayName) => displayName.split(/\s+/).filter(Boolean).map((part) => part[0]).join("").substring(0, 2).toUpperCase();
function notificationsLabel(count) {
  if (typeof count !== "number" || !Number.isFinite(count) || count <= 0) return "Notifications";
  return `Notifications, ${_chunkMEZZDBCOcjs.counterText.call(void 0, count) === "9+" ? "plus de 9" : Math.trunc(count)} non lues`;
}
var Header = ({
  user,
  setSidebarOpen,
  menuButtonRef,
  onPageChange,
  profileHref = null,
  onLogout,
  confirmLogout = true,
  isAdmin = false,
  onSearch,
  onSearchChange,
  searchValue,
  searchLabel = "Rechercher",
  searchPlaceholder = "Rechercher un dossier, un agent\u2026",
  searchSource,
  searchScopeLabel,
  searchResultHref,
  onSearchNavigate,
  onNotificationsClick,
  notificationCount,
  showProfile,
  showSettings,
  showAdministration,
  showCommune = true,
  commune,
  showDate = true,
  date
}) => {
  var _a, _b, _c, _d, _e, _f, _g;
  const showSearch = Boolean(onSearch || onSearchChange || searchSource);
  const communeName = (_a = commune == null ? void 0 : commune.trim()) != null ? _a : "";
  const communeShown = showCommune && Boolean(communeName);
  const accountTriggerRef = _react2.default.useRef(null);
  const [logoutOpen, setLogoutOpen] = _react2.default.useState(false);
  const [loggingOut, setLoggingOut] = _react2.default.useState(false);
  const requestLogout = () => {
    var _a2;
    if (!confirmLogout) {
      void (onLogout == null ? void 0 : onLogout());
      return;
    }
    (_a2 = accountTriggerRef.current) == null ? void 0 : _a2.focus();
    setLogoutOpen(true);
  };
  const confirmAndLogout = async () => {
    setLoggingOut(true);
    try {
      await (onLogout == null ? void 0 : onLogout());
      setLogoutOpen(false);
    } catch (e) {
    } finally {
      setLoggingOut(false);
    }
  };
  const hasIdentity = Boolean(
    ((_b = user == null ? void 0 : user.name) == null ? void 0 : _b.trim()) || ((_c = user == null ? void 0 : user.first_name) == null ? void 0 : _c.trim()) || ((_d = user == null ? void 0 : user.last_name) == null ? void 0 : _d.trim()) || ((_e = user == null ? void 0 : user.email) == null ? void 0 : _e.trim())
  );
  const displayName = getDisplayName(user);
  const displayEmail = ((_f = user == null ? void 0 : user.email) == null ? void 0 : _f.trim()) || "";
  const displayService = ((_g = user == null ? void 0 : user.service) == null ? void 0 : _g.trim()) || "";
  const avatarSrc = (user == null ? void 0 : user.avatar) || (user == null ? void 0 : user.avatarUrl);
  const role = user == null ? void 0 : user.role;
  const normalizedRole = normalizeRole(role);
  const roleLabel = isAdmin || normalizedRole === "admin" ? "Administrateur" : roleLabels[normalizedRole] || (role == null ? void 0 : role.trim());
  const canAdministrate = isAdmin || normalizedRole === "admin";
  const handleProfileClick = (event) => {
    if (onPageChange && profileHref && !/^https?:\/\//i.test(profileHref)) {
      event.preventDefault();
      onPageChange("profile");
    }
  };
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "header", { className: "flex h-16 items-center justify-between gap-3 border-b border-b-[var(--mairie-shell-border)] bg-[var(--mairie-shell-background)] px-4 text-[var(--mairie-text)] sm:px-6", ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Header"), children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex min-w-0 flex-1 items-center gap-3 sm:gap-4", children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        "button",
        {
          ref: menuButtonRef,
          type: "button",
          "aria-label": "Ouvrir la navigation",
          className: "inline-flex h-9 w-9 items-center justify-center rounded-md border border-transparent text-[var(--mairie-text)] transition-colors hover:border-[var(--mairie-accent)]/30 hover:bg-[var(--mairie-success-action-background)]/10 lg:hidden",
          onClick: () => setSidebarOpen == null ? void 0 : setSidebarOpen(true),
          children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _lucidereact.Menu, { className: "h-4 w-4" })
        }
      ),
      communeShown && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "p", { "data-header-commune": true, className: "m-0 flex min-w-0 max-w-[16rem] flex-col leading-tight", children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "sr-only text-xs text-[var(--mairie-muted)] sm:not-sr-only", children: "Mairie de " }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "strong", { className: "truncate text-lg font-bold text-[var(--mairie-text)] sm:text-xl", children: communeName })
      ] }),
      communeShown && showSearch && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "aria-hidden": "true", "data-header-separator": true, className: "hidden h-8 w-px shrink-0 bg-[var(--mairie-border)] sm:block" }),
      showSearch && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
        HeaderSearch,
        {
          label: searchLabel,
          placeholder: searchPlaceholder,
          value: searchValue,
          onChange: onSearchChange,
          onSearch,
          scopeLabel: searchScopeLabel,
          searchSource,
          resultHref: searchResultHref,
          onNavigate: onSearchNavigate
        }
      )
    ] }),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "flex shrink-0 items-center gap-4", children: [
      showDate && ((date == null ? void 0 : date.trim()) ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "data-header-date": true, className: "hidden whitespace-nowrap text-sm text-[var(--mairie-muted)] md:inline", children: date.trim() }) : /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.CurrentDate, { "data-header-date": true, className: "hidden whitespace-nowrap text-sm text-[var(--mairie-muted)] md:inline" })),
      onNotificationsClick && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
        "button",
        {
          type: "button",
          "aria-label": notificationsLabel(notificationCount),
          className: "relative inline-flex h-8 w-8 items-center justify-center rounded-md border border-transparent text-[var(--mairie-text)] transition-colors hover:border-[var(--mairie-accent)]/30 hover:bg-[var(--mairie-success-action-background)]/10",
          onClick: onNotificationsClick,
          children: [
            /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _lucidereact.Bell, { className: "h-[17px] w-[17px]", strokeWidth: 1.8 }),
            typeof notificationCount === "number" && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.Counter, { value: notificationCount, className: "absolute -right-1 -top-1" })
          ]
        }
      ),
      hasIdentity && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _chunkMEZZDBCOcjs.DropdownMenu, { children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          "button",
          {
            ref: accountTriggerRef,
            type: "button",
            className: "inline-flex h-9 items-center justify-center gap-3 rounded-md border border-transparent px-1 text-sm font-medium text-[var(--mairie-text)] transition-colors hover:border-[var(--mairie-accent)]/30 hover:bg-[var(--mairie-success-action-background)]/10",
            children: [
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                _chunkMEZZDBCOcjs.Avatar,
                {
                  src: avatarSrc,
                  alt: displayName,
                  fallback: getInitials(displayName),
                  size: "s",
                  className: "border-2 border-[var(--mairie-accent)]"
                }
              ),
              /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { "data-header-identity": true, className: "hidden min-w-0 max-w-[12rem] flex-col text-left leading-tight sm:flex", children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { className: "truncate", children: displayName }),
                roleLabel && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "span", { "data-header-role": true, className: "truncate text-xs font-normal text-[var(--mairie-muted)]", children: roleLabel })
              ] }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _lucidereact.ChevronDown, { className: "hidden h-4 w-4 sm:inline", strokeWidth: 1.8 })
            ]
          }
        ) }),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
          _chunkMEZZDBCOcjs.DropdownMenuContent,
          {
            align: "end",
            sideOffset: 7,
            className: "!w-[260px] !min-w-[260px] !rounded-lg !border-[var(--mairie-border)] bg-[var(--mairie-surface)] !p-0 shadow-[var(--mairie-shadow)]",
            children: [
              /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "space-y-2.5 px-3.5 py-3 text-sm", children: [
                /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "text-[10px] font-semibold uppercase tracking-wide text-[var(--mairie-muted)]", children: "Nom" }),
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-0.5 break-words font-semibold leading-5 text-[var(--mairie-text)]", children: displayName })
                ] }),
                displayEmail && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "text-[10px] font-semibold uppercase tracking-wide text-[var(--mairie-muted)]", children: "Adresse e-mail" }),
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-0.5 break-all text-xs leading-5 text-[var(--mairie-muted)]", children: displayEmail })
                ] }),
                roleLabel && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "text-[10px] font-semibold uppercase tracking-wide text-[var(--mairie-muted)]", children: "R\xF4le" }),
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-0.5 text-xs font-medium leading-5 text-[var(--mairie-teal-text)]", children: roleLabel })
                ] }),
                displayService && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { children: [
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "text-[10px] font-semibold uppercase tracking-wide text-[var(--mairie-muted)]", children: "Groupe ou service" }),
                  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "mt-0.5 break-words text-xs leading-5 text-[var(--mairie-muted)]", children: displayService })
                ] })
              ] }),
              /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.DropdownMenuSeparator, { className: "mx-0 my-0 bg-[var(--mairie-surface-raised)]" }),
              (showProfile != null ? showProfile : Boolean(profileHref || onPageChange)) && (profileHref ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
                _chunkMEZZDBCOcjs.DropdownMenuItem,
                {
                  asChild: true,
                  onClick: handleProfileClick,
                  className: "cursor-pointer !gap-3 !rounded-none !px-3 !py-2.5 text-sm font-normal !text-[var(--mairie-muted)] hover:!bg-[var(--mairie-surface-raised)]",
                  children: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "a", { href: profileHref, children: [
                    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _lucidereact.User, { className: "h-4 w-4 shrink-0 text-[var(--mairie-muted)]", strokeWidth: 1.7 }),
                    "Profil"
                  ] })
                }
              ) : /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
                _chunkMEZZDBCOcjs.DropdownMenuItem,
                {
                  onClick: () => onPageChange == null ? void 0 : onPageChange("profile"),
                  className: "cursor-pointer !gap-3 !rounded-none !px-3 !py-2.5 text-sm font-normal !text-[var(--mairie-muted)] hover:!bg-[var(--mairie-surface-raised)]",
                  children: [
                    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _lucidereact.User, { className: "h-4 w-4 shrink-0 text-[var(--mairie-muted)]", strokeWidth: 1.7 }),
                    "Profil"
                  ]
                }
              )),
              (showSettings != null ? showSettings : Boolean(onPageChange)) && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
                _chunkMEZZDBCOcjs.DropdownMenuItem,
                {
                  onClick: () => onPageChange == null ? void 0 : onPageChange("settings"),
                  className: "cursor-pointer !gap-3 !rounded-none !px-3 !py-2.5 text-sm font-normal !text-[var(--mairie-muted)] hover:!bg-[var(--mairie-surface-raised)]",
                  children: [
                    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _lucidereact.Settings, { className: "h-4 w-4 shrink-0 text-[var(--mairie-muted)]", strokeWidth: 1.7 }),
                    "Param\xE8tres"
                  ]
                }
              ),
              canAdministrate && (showAdministration != null ? showAdministration : Boolean(onPageChange)) && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.DropdownMenuSeparator, { className: "mx-0 my-0 bg-[var(--mairie-surface-raised)]" }),
                /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
                  _chunkMEZZDBCOcjs.DropdownMenuItem,
                  {
                    onClick: () => onPageChange == null ? void 0 : onPageChange("admin"),
                    className: "cursor-pointer !gap-3 !rounded-none !px-3 !py-2.5 text-sm font-normal !text-[var(--mairie-muted)] hover:!bg-[var(--mairie-surface-raised)]",
                    children: [
                      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _lucidereact.Shield, { className: "h-4 w-4 shrink-0 text-[var(--mairie-muted)]", strokeWidth: 1.7 }),
                      "Administration"
                    ]
                  }
                )
              ] }),
              onLogout && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, _jsxruntime.Fragment, { children: [
                /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.DropdownMenuSeparator, { className: "mx-0 my-0 bg-[var(--mairie-surface-raised)]" }),
                /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, 
                  _chunkMEZZDBCOcjs.DropdownMenuItem,
                  {
                    onClick: requestLogout,
                    className: "cursor-pointer !gap-3 !rounded-none !px-3 !py-2.5 text-sm font-normal !text-[var(--mairie-error-text)] hover:!bg-[var(--mairie-error-surface)]",
                    children: [
                      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _lucidereact.LogOut, { className: "h-4 w-4 shrink-0 text-[var(--mairie-muted)]", strokeWidth: 1.7 }),
                      "D\xE9connexion"
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ] })
    ] }),
    onLogout && confirmLogout && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      _chunkMEZZDBCOcjs.ConfirmModal,
      {
        open: logoutOpen,
        role: "alertdialog",
        size: "s",
        title: /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "span", { className: "inline-flex items-center gap-2", children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _lucidereact.LogOut, { "aria-hidden": "true", className: "h-5 w-5 text-[var(--mairie-muted)]" }),
          "Se d\xE9connecter ?"
        ] }),
        message: "Vous allez \xEAtre d\xE9connect\xE9 de Mairie360 sur cet appareil. Pensez \xE0 enregistrer vos modifications en cours.",
        destructive: false,
        confirmLabel: "Se d\xE9connecter",
        confirmIcon: _lucidereact.LogOut,
        initialFocus: "cancel",
        busy: loggingOut,
        onCancel: () => setLogoutOpen(false),
        onConfirm: () => {
          void confirmAndLogout();
        }
      }
    )
  ] });
};

// src/components/AppShell/AppShell.tsx


// src/components/AppShell/components/FocusAside/FocusAside.tsx



function FocusAside({ children, label, open, onToggle }) {
  const asideId = _react2.default.useId();
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "app-focus-aside", children: [
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "button", { type: "button", className: "app-focus-aside-toggle", "aria-expanded": open, "aria-controls": asideId, onClick: onToggle, children: [
      /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _lucidereact.ListTree, { "aria-hidden": "true", className: "h-4 w-4" }),
      label
    ] }),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "nav", { id: asideId, "aria-label": label, className: "app-focus-aside-nav", children })
  ] });
}

// src/components/AppShell/AppShell.tsx

var noDestinations = {};
var isAbsoluteWebUrl2 = (href) => /^https?:\/\//i.test(href);
var isSafeRelativeUrl2 = (href) => !href.startsWith("//") && !href.includes("\\") && !/^[a-z][a-z\d+.-]*:/i.test(href);
var safeHref = (href) => {
  const value = href == null ? void 0 : href.trim();
  return value && (isAbsoluteWebUrl2(value) || isSafeRelativeUrl2(value)) ? value : void 0;
};
var AppShell = ({
  layout = "default",
  bar,
  aside,
  asideLabel,
  content,
  footer,
  showFooter = false,
  collapsibleSidebar = false,
  sidebarCookieDomain,
  desktopNavigation,
  skipLinkInactive = false,
  commune,
  activeItem = "dashboard",
  isAdmin = false,
  user,
  onLogout,
  mainLayout = "scroll",
  hrefs = noDestinations,
  onNavigate,
  onPageChange,
  headerProps,
  notificationsSource,
  searchSource,
  searchResultHref,
  sidebarProps,
  footerProps,
  footerPlacement = "sidebar",
  children,
  className = "",
  ...props
}) => {
  var _a, _b, _c, _d, _e;
  const focus = layout === "focus";
  const hasAside = aside !== void 0 && aside !== null && aside !== false;
  const [asideOpen, setAsideOpen] = _react2.default.useState(false);
  const accountKey = JSON.stringify(user != null ? user : {});
  const [notificationsOwner, setNotificationsOwner] = _react2.default.useState(null);
  const [notificationReceipt, setNotificationReceipt] = _react2.default.useState(null);
  const notificationsOpen = notificationsOwner === accountKey && !focus;
  const notificationCount = (notificationReceipt == null ? void 0 : notificationReceipt.owner) === accountKey ? notificationReceipt.count : void 0;
  const receiveNotificationCount = _react2.default.useCallback((count) => setNotificationReceipt({ owner: accountKey, count }), [accountKey]);
  const [sidebarOpenRequested, setSidebarOpen] = _react2.default.useState(false);
  const sidebarOpen = sidebarOpenRequested && !focus;
  const [collapsed, setCollapsed] = _react2.default.useState(true);
  configureSidebarCookieDomain(sidebarCookieDomain);
  const effectiveFooterPlacement = collapsibleSidebar ? "content" : footerPlacement;
  const mainId = _react2.default.useId();
  const mainRef = _react2.default.useRef(null);
  const menuButtonRef = _react2.default.useRef(null);
  const drawerRef = _react2.default.useRef(null);
  const closeButtonRef = _react2.default.useRef(null);
  _react2.default.useEffect(() => {
    if (!focus) return;
    setSidebarOpen(false);
    setNotificationsOwner(null);
  }, [focus]);
  _react2.default.useEffect(() => {
    var _a2;
    if (!sidebarOpen) return;
    (_a2 = closeButtonRef.current) == null ? void 0 : _a2.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSidebarOpen(false);
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = Array.from(
        drawerRef.current.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
      ).filter((element) => element.tabIndex >= 0 && !element.closest('[aria-hidden="true"]'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!first || !last) {
        event.preventDefault();
        drawerRef.current.focus();
      } else if (!active || !focusable.includes(active) || event.shiftKey && active === first || !event.shiftKey && active === last) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1024) setSidebarOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      var _a3;
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", closeOnDesktop);
      if ((_a3 = menuButtonRef.current) == null ? void 0 : _a3.isConnected) menuButtonRef.current.focus();
    };
  }, [sidebarOpen]);
  const { items = defaultSidebarItems, onItemSelect, className: sidebarClassName, brandLogoSrc: _ignoredLogo, brandLogoAlt: _ignoredLogoAlt, ...brandSidebarProps } = sidebarProps != null ? sidebarProps : {};
  const communeName = ((_b = (_a = commune != null ? commune : sidebarProps == null ? void 0 : sidebarProps.brandLabel) != null ? _a : (headerProps == null ? void 0 : headerProps.showCommune) === false ? void 0 : headerProps == null ? void 0 : headerProps.commune) == null ? void 0 : _b.trim()) || void 0;
  const restSidebarProps = { ...brandSidebarProps, brandLabel: communeName };
  const shellSidebarProps = { ...restSidebarProps, items, onItemSelect };
  const canNavigate = (itemId) => {
    return Boolean(safeHref(hrefs[itemId]) || onPageChange);
  };
  const visibleItems = items.filter((item) => canNavigate(item.id));
  const navigate = (itemId) => {
    var _a2;
    setSidebarOpen(false);
    const destinationId = itemId === "profile" && !hrefs.profile ? "settings" : itemId;
    const href = (_a2 = hrefs[destinationId]) == null ? void 0 : _a2.trim();
    if (href && isAbsoluteWebUrl2(href)) {
      window.location.assign(href);
      return;
    }
    if (href && isSafeRelativeUrl2(href)) {
      if (onNavigate) onNavigate(href, destinationId);
      else window.location.assign(href);
      return;
    }
    onPageChange == null ? void 0 : onPageChange(itemId);
  };
  const handleSidebarItemSelect = (item) => {
    onItemSelect == null ? void 0 : onItemSelect(item);
    navigate(item.id);
  };
  const profileHref = safeHref(hrefs.profile) || safeHref(hrefs.settings) || null;
  const headerCanNavigate = canNavigate("profile") || canNavigate("settings") || canNavigate("admin");
  const renderSidebar = () => /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    Sidebar,
    {
      ...restSidebarProps,
      activeItem,
      isAdmin,
      items: visibleItems,
      onItemSelect: handleSidebarItemSelect,
      footer: showFooter && effectiveFooterPlacement === "sidebar" ? /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Footer, { ...footerProps, variant: "sidebar" }) : void 0,
      className: _chunkMEZZDBCOcjs.joinClasses.call(void 0, "h-full", collapsibleSidebar ? "app-published-sidebar" : void 0, sidebarClassName)
    }
  );
  const rootClassName = focus ? _chunkMEZZDBCOcjs.joinClasses.call(void 0, "app-focus-shell font-sans text-[var(--mairie-text)]", hasAside ? "app-focus-shell-with-aside" : void 0, className) : _chunkMEZZDBCOcjs.joinClasses.call(void 0, "app-shell-veil h-screen overflow-hidden font-sans text-[var(--mairie-text)]", collapsibleSidebar ? "app-shell-frame flex flex-col" : void 0, className);
  const mainClassName = focus ? "app-focus-content focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--mairie-accent)]" : _chunkMEZZDBCOcjs.joinClasses.call(void 0, "app-shell-main-area min-h-0 flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--mairie-accent)]", mainLayout === "fill" ? void 0 : "overflow-auto", collapsibleSidebar ? "app-shell-main" : mainLayout === "fill" ? void 0 : "px-4 py-6 sm:px-6 lg:px-8 lg:py-8");
  const defaultFooter = !focus && showFooter && !collapsibleSidebar && effectiveFooterPlacement === "content";
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ...props, ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "AppShell", props), "data-layout": focus ? "focus" : void 0, "data-aside-open": focus && hasAside ? asideOpen : void 0, "data-sidebar-collapsed": !focus && collapsibleSidebar ? collapsed : void 0, className: rootClassName, children: [
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { inert: skipLinkInactive || sidebarOpen || notificationsOpen, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      "a",
      {
        href: `#${mainId}`,
        onClick: () => {
          var _a2;
          return (_a2 = mainRef.current) == null ? void 0 : _a2.focus();
        },
        className: "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[var(--mairie-surface)] focus:p-3 focus:font-semibold focus:text-[var(--mairie-accent)] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[var(--mairie-accent)]",
        children: "Aller au contenu"
      }
    ) }),
    notificationsOpen && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, _chunkMEZZDBCOcjs.NotificationCenter, { source: notificationsSource, onClose: () => setNotificationsOwner(null), onUnreadCount: receiveNotificationCount }, accountKey),
    /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: focus ? "app-focus-contents" : collapsibleSidebar ? "app-shell-body flex min-h-0 flex-1" : "flex h-screen", children: [
      !focus && (desktopNavigation !== void 0 ? desktopNavigation : collapsibleSidebar && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, DesktopNavigation, { activeItem, isAdmin, hrefs, onNavigate, onPageChange, sidebarProps: shellSidebarProps, inactive: skipLinkInactive || sidebarOpen || notificationsOpen, onCollapsedChange: setCollapsed })),
      !focus && !collapsibleSidebar && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "hidden shrink-0 lg:block", children: renderSidebar() }),
      sidebarOpen && /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ref: drawerRef, tabIndex: -1, className: "fixed inset-0 z-50 lg:hidden", role: "dialog", "aria-modal": "true", "aria-label": "Navigation mobile", children: [
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          "button",
          {
            type: "button",
            tabIndex: -1,
            "aria-hidden": "true",
            className: "absolute inset-0 h-full w-full bg-[var(--mairie-overlay-background)]/35",
            onClick: () => setSidebarOpen(false)
          }
        ),
        /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: "app-shell-drawer relative h-full w-[260px] max-w-[82vw] shadow-2xl", children: [
          /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
            "button",
            {
              ref: closeButtonRef,
              type: "button",
              "aria-label": "Fermer la navigation",
              className: "absolute right-3 top-3 z-10 rounded-md p-2 text-[var(--mairie-navigation-text)] hover:bg-[var(--mairie-navigation-hover-background)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--mairie-navigation-text)]",
              onClick: () => setSidebarOpen(false),
              children: "\xD7"
            }
          ),
          renderSidebar()
        ] })
      ] }),
      /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { className: focus ? "app-focus-contents" : "flex min-w-0 flex-1 flex-col", inert: sidebarOpen || notificationsOpen, children: [
        !focus && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
          Header,
          {
            ...headerProps,
            commune: communeName,
            showCommune: Boolean(communeName),
            notificationCount: notificationCount != null ? notificationCount : headerProps == null ? void 0 : headerProps.notificationCount,
            onNotificationsClick: (_c = headerProps == null ? void 0 : headerProps.onNotificationsClick) != null ? _c : (() => setNotificationsOwner(accountKey)),
            user,
            isAdmin,
            setSidebarOpen,
            menuButtonRef,
            onPageChange: headerCanNavigate ? navigate : void 0,
            onLogout,
            profileHref,
            showProfile: canNavigate("profile") || canNavigate("settings"),
            showSettings: canNavigate("settings"),
            showAdministration: canNavigate("admin"),
            searchSource: searchSource != null ? searchSource : headerProps == null ? void 0 : headerProps.searchSource,
            searchResultHref: (_d = searchResultHref != null ? searchResultHref : headerProps == null ? void 0 : headerProps.searchResultHref) != null ? _d : ((item, module) => module === "agents" && !isAdmin ? void 0 : globalSearchHref(item, module, hrefs)),
            onSearchNavigate: (_e = headerProps == null ? void 0 : headerProps.onSearchNavigate) != null ? _e : onNavigate ? (href) => isAbsoluteWebUrl2(href) ? window.location.assign(href) : onNavigate(href, "search") : void 0
          },
          accountKey
        ),
        focus && bar !== void 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "header", { className: "app-focus-bar", children: bar }),
        focus && hasAside && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, FocusAside, { label: asideLabel != null ? asideLabel : "Sommaire", open: asideOpen, onToggle: () => setAsideOpen((open) => !open), children: aside }),
        /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "main", { id: mainId, ref: mainRef, tabIndex: -1, "data-layout": focus ? void 0 : mainLayout, className: mainClassName, children: focus ? content != null ? content : children : children }),
        focus ? footer !== void 0 && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "app-focus-footer", children: footer }) : defaultFooter && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Footer, { ...footerProps, variant: "horizontal" })
      ] })
    ] }),
    !focus && showFooter && collapsibleSidebar && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "app-shell-footer shrink-0", inert: sidebarOpen || notificationsOpen, children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, Footer, { ...footerProps, className: _chunkMEZZDBCOcjs.joinClasses.call(void 0, "app-accessible-footer", footerProps == null ? void 0 : footerProps.className), variant: "horizontal" }) })
  ] });
};

// src/components/PublicBackdrop/PublicBackdrop.tsx


// src/components/PublicBackdrop/ribbons.ts
var BACKDROP_WIDTH = 1440;
var BACKDROP_HEIGHT = 900;
var ribbons = [
  { token: "--mairie-action-background", opacity: 0.17, start: -58, rise: 210, thickness: 236, amplitude: 63, duration: 29, reverse: false },
  { token: "--mairie-secondary", opacity: 0.07, start: 443, rise: 473, thickness: 173, amplitude: 81, duration: 22, reverse: true },
  { token: "--mairie-action-background", opacity: 0.24, start: 790, rise: 525, thickness: 205, amplitude: 72, duration: 25, reverse: false },
  { token: "--mairie-accent", opacity: 0.17, start: 1041, rise: 473, thickness: 236, amplitude: 54, duration: 33, reverse: true }
];
var round = (value) => Math.round(value * 10) / 10;
function ribbonPath(ribbon, phase) {
  const left = -120;
  const right = BACKDROP_WIDTH + 120;
  const middle = (left + right) / 2;
  const edge = (offset, reversed) => {
    const y = (x) => ribbon.start + offset - (x - left) / (right - left) * ribbon.rise;
    const wave = ribbon.amplitude * phase;
    const points = [
      [left, y(left)],
      [left + (middle - left) / 3, y(left + (middle - left) / 3) - wave],
      [left + 2 * (middle - left) / 3, y(left + 2 * (middle - left) / 3) - wave],
      [middle, y(middle)],
      [middle + (right - middle) / 3, y(middle + (right - middle) / 3) + wave],
      [middle + 2 * (right - middle) / 3, y(middle + 2 * (right - middle) / 3) + wave],
      [right, y(right)]
    ].map(([x, value]) => `${round(x)} ${round(value)}`);
    const ordered = reversed ? [...points].reverse() : points;
    return { from: ordered[0], curves: `C ${ordered[1]} ${ordered[2]} ${ordered[3]} C ${ordered[4]} ${ordered[5]} ${ordered[6]}` };
  };
  const top = edge(0, false);
  const bottom = edge(ribbon.thickness, true);
  return `M ${top.from} ${top.curves} L ${bottom.from} ${bottom.curves} Z`;
}

// src/components/PublicBackdrop/PublicBackdrop.tsx

var reducedMotionQuery = "(prefers-reduced-motion: reduce)";
var spline = "0.45 0 0.55 1;0.45 0 0.55 1";
var reducedMotion = () => typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia(reducedMotionQuery) : void 0;
var subscribeMotion = (notify) => {
  var _a;
  const query = reducedMotion();
  (_a = query == null ? void 0 : query.addEventListener) == null ? void 0 : _a.call(query, "change", notify);
  return () => {
    var _a2;
    return (_a2 = query == null ? void 0 : query.removeEventListener) == null ? void 0 : _a2.call(query, "change", notify);
  };
};
var subscribeVisibility = (notify) => {
  if (typeof document === "undefined") return () => {
  };
  document.addEventListener("visibilitychange", notify);
  return () => document.removeEventListener("visibilitychange", notify);
};
var never = () => false;
function PublicBackdrop({ animated = true, className = "", style, ...props }) {
  const svgRef = _react2.default.useRef(null);
  const motionAllowed = _react2.default.useSyncExternalStore(subscribeMotion, () => {
    var _a;
    return !((_a = reducedMotion()) == null ? void 0 : _a.matches);
  }, never);
  const motion = animated && motionAllowed;
  const hidden = _react2.default.useSyncExternalStore(subscribeVisibility, () => document.visibilityState === "hidden", never);
  _react2.default.useEffect(() => {
    var _a, _b;
    const svg = svgRef.current;
    if (!motion || !svg) return;
    if (hidden) (_a = svg.pauseAnimations) == null ? void 0 : _a.call(svg);
    else (_b = svg.unpauseAnimations) == null ? void 0 : _b.call(svg);
  }, [hidden, motion]);
  return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "svg",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "PublicBackdrop", props),
      ref: svgRef,
      "aria-hidden": "true",
      focusable: "false",
      viewBox: `0 0 ${BACKDROP_WIDTH} ${BACKDROP_HEIGHT}`,
      preserveAspectRatio: "xMidYMid slice",
      "data-animated": motion || void 0,
      "data-paused": motion && hidden ? true : void 0,
      className: `mairie-public-backdrop pointer-events-none fixed inset-0 z-0 h-full w-full ${className}`.trim(),
      style,
      children: ribbons.map((ribbon) => {
        const shapes = [ribbonPath(ribbon, 1), ribbonPath(ribbon, -1)];
        const [from, to] = ribbon.reverse ? [shapes[1], shapes[0]] : shapes;
        return /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "path", { d: from, "data-ribbon": ribbon.token.slice("--mairie-".length), style: { fill: `var(${ribbon.token})`, fillOpacity: ribbon.opacity }, children: motion && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "animate", { attributeName: "d", values: `${from};${to};${from}`, keyTimes: "0;0.5;1", calcMode: "spline", keySplines: spline, dur: `${ribbon.duration}s`, repeatCount: "indefinite" }) }, `${ribbon.token}-${ribbon.start}`);
      })
    }
  );
}

// src/components/AccessibleShell/AccessibleShell.tsx

var _react3 = require('@mairie360/lib-components/react');

var alertDialogSelector = '[role="alertdialog"][aria-modal="true"]';
function alertDialogVisible(dialog, container) {
  if (dialog.closest('[hidden], [aria-hidden="true"], [inert]')) return false;
  const view = container.ownerDocument.defaultView;
  for (let node = dialog; node; node = node.parentElement) {
    const style = view == null ? void 0 : view.getComputedStyle(node);
    if ((style == null ? void 0 : style.display) === "none" || (style == null ? void 0 : style.visibility) === "hidden" || (style == null ? void 0 : style.visibility) === "collapse") return false;
  }
  return true;
}
function useAlertDialogScope(frame) {
  const [active, setActive] = _react2.default.useState(false);
  _react2.default.useEffect(() => {
    const container = frame.current;
    if (!container || typeof MutationObserver === "undefined") return;
    const update = () => setActive([...container.querySelectorAll(alertDialogSelector)].some((dialog) => alertDialogVisible(dialog, container)));
    update();
    const observer = new MutationObserver(update);
    observer.observe(container, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["role", "aria-modal", "aria-hidden", "hidden", "inert", "class", "style"]
    });
    return () => observer.disconnect();
  }, [frame]);
  return active;
}
var AccessibleShell = ({ children, footerProps, sidebarProps, backdrop = "none", className = "", ...props }) => {
  const role = _react3.useInstanceRole.call(void 0, );
  const frame = _react2.default.useRef(null);
  const modalActive = _react3.useModalFocusScope.call(void 0, frame);
  const alertDialogActive = useAlertDialogScope(frame);
  const navigationInactive = modalActive || alertDialogActive;
  return /* @__PURE__ */ _jsxruntime.jsxs.call(void 0, "div", { ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "AccessibleShell", props), ref: frame, className: "app-shell-root", "data-navigation-inactive": navigationInactive || void 0, "data-backdrop": backdrop === "ribbons" ? "ribbons" : void 0, children: [
    backdrop === "ribbons" && /* @__PURE__ */ _jsxruntime.jsx.call(void 0, PublicBackdrop, {}),
    /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
      AppShell,
      {
        ..._chunkMEZZDBCOcjs.withoutMarker.call(void 0, props),
        className,
        collapsibleSidebar: true,
        isAdmin: role === "Admin",
        skipLinkInactive: navigationInactive,
        sidebarProps,
        footerPlacement: "content",
        footerProps,
        children: /* @__PURE__ */ _jsxruntime.jsx.call(void 0, "div", { className: "app-main-content", children })
      }
    )
  ] });
};

// src/components/Logo/Logo.tsx

var Logo = ({ size = "m", alt = "Mairie 360", src = _chunkMEZZDBCOcjs.mairie360LogoSrc, className = "", style, ...props }) => (
  // eslint-disable-next-line @next/next/no-img-element -- consumers choose their image loader; the asset is a bundled data URL.
  /* @__PURE__ */ _jsxruntime.jsx.call(void 0, 
    "img",
    {
      ...props,
      ..._chunkMEZZDBCOcjs.componentMarker.call(void 0, "Logo", props),
      src,
      alt,
      "data-size": size,
      className: `mairie-logo block w-auto object-contain ${className}`.trim(),
      style: { height: `var(--mairie-logo-${size})`, ...style }
    }
  )
);



















exports.Footer = Footer; exports.defaultSidebarItems = defaultSidebarItems; exports.Sidebar = Sidebar; exports.DesktopNavigation = DesktopNavigation; exports.SIDEBAR_COOKIE = SIDEBAR_COOKIE; exports.validSidebarCookieDomain = validSidebarCookieDomain; exports.configureSidebarCookieDomain = configureSidebarCookieDomain; exports.readSidebarPreference = readSidebarPreference; exports.sidebarPreferenceCookie = sidebarPreferenceCookie; exports.globalSearchModuleLabels = globalSearchModuleLabels; exports.createBffSearchSource = createBffSearchSource; exports.globalSearchHref = globalSearchHref; exports.Header = Header; exports.AppShell = AppShell; exports.PublicBackdrop = PublicBackdrop; exports.AccessibleShell = AccessibleShell; exports.Logo = Logo;
//# sourceMappingURL=chunk-ZYYOHLLU.cjs.map