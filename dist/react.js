"use client";
"use client";

// src/kit/react.tsx
import { createContext, useContext, useEffect as useEffect2, useState as useState2 } from "react";
import { configureAppearanceCookieDomain, startAppearanceSync } from "@mairie360/lib-components/theme";
import { setInstanceTimeZone } from "@mairie360/lib-components/shared";

// src/kit/use-page-url-state.ts
import { useCallback, useEffect, useState } from "react";
import { pageStateUrl, readPageUrlState } from "@mairie360/lib-components/shared";
var URL_STATE_EVENT = "mairie360:page-state";
function usePageUrlState(schema, initialSearch) {
  const [state, setState] = useState(() => readPageUrlState(initialSearch != null ? initialSearch : "", schema));
  const [ready, setReady] = useState(initialSearch !== void 0);
  useEffect(() => {
    var _a, _b;
    const browser = typeof window === "undefined" ? void 0 : window;
    if (!browser) {
      setReady(true);
      return;
    }
    const receive = () => {
      var _a2, _b2;
      setState(readPageUrlState((_b2 = (_a2 = browser.location) == null ? void 0 : _a2.search) != null ? _b2 : "", schema));
      setReady(true);
    };
    receive();
    (_a = browser.addEventListener) == null ? void 0 : _a.call(browser, "popstate", receive);
    (_b = browser.addEventListener) == null ? void 0 : _b.call(browser, URL_STATE_EVENT, receive);
    return () => {
      var _a2, _b2;
      (_a2 = browser.removeEventListener) == null ? void 0 : _a2.call(browser, "popstate", receive);
      (_b2 = browser.removeEventListener) == null ? void 0 : _b2.call(browser, URL_STATE_EVENT, receive);
    };
  }, [schema]);
  const update = useCallback((patch, mode = "push") => {
    var _a;
    const browser = typeof window === "undefined" ? void 0 : window;
    if (!((_a = browser == null ? void 0 : browser.history) == null ? void 0 : _a.pushState) || !browser.location.href) {
      const accepted = Object.fromEntries(Object.entries(patch).filter(([key]) => Object.prototype.hasOwnProperty.call(schema, key)).map(([key, value]) => [key, schema[key].accept(value) ? value : schema[key].defaultValue]));
      setState((current2) => ({ ...current2, ...accepted }));
      return;
    }
    const next = pageStateUrl(browser.location.href, patch, schema);
    const current = `${browser.location.pathname}${browser.location.search}${browser.location.hash}`;
    if (next !== current) {
      browser.history[mode === "push" ? "pushState" : "replaceState"](browser.history.state, "", next);
      browser.dispatchEvent(new Event(URL_STATE_EVENT));
    }
  }, [schema]);
  return { state, ready, update };
}

// src/kit/react.tsx
import { jsx } from "react/jsx-runtime";
var InstanceContext = createContext({ role: "Guest", timeZone: "UTC" });
function InstanceProvider({ role, timeZone, children, appearance, appearanceCookieDomain }) {
  useEffect2(() => {
    configureAppearanceCookieDomain(appearanceCookieDomain);
    return startAppearanceSync({ appearance });
  }, [appearance, appearanceCookieDomain]);
  if (typeof window !== "undefined") setInstanceTimeZone(timeZone);
  return /* @__PURE__ */ jsx(InstanceContext.Provider, { value: { role, timeZone }, children });
}
function useInstanceRole() {
  return useContext(InstanceContext).role;
}
function useInstanceTimeZone() {
  return useContext(InstanceContext).timeZone;
}
var modalSelector = '[role="dialog"][aria-modal="true"]';
var tabSelector = 'button, a[href], input:not([type="hidden"]), select, textarea, [tabindex]';
function modalVisible(node) {
  if (node.closest('[hidden], [aria-hidden="true"], [inert]')) return false;
  const view = node.ownerDocument.defaultView;
  const visibility = view == null ? void 0 : view.getComputedStyle(node).visibility;
  if (visibility === "hidden" || visibility === "collapse") return false;
  for (let ancestor = node; ancestor; ancestor = ancestor.parentElement) {
    if ((view == null ? void 0 : view.getComputedStyle(ancestor).display) === "none") return false;
  }
  return true;
}
function modalTabStops(dialog) {
  return [...dialog.querySelectorAll(tabSelector)].filter((node) => node.tabIndex >= 0 && !node.matches(":disabled") && modalVisible(node));
}
function useModalFocusScope(frame) {
  const [modalActive, setModalActive] = useState2(false);
  useEffect2(() => {
    const container = frame.current;
    if (!container) return;
    const document = container.ownerDocument;
    let dialog;
    let opener = null;
    let lastFocus = document.activeElement;
    let outsideFocus = (lastFocus == null ? void 0 : lastFocus.closest(modalSelector)) ? null : lastFocus;
    let ownsFocus = false;
    let disposed = false;
    const returnTargets = /* @__PURE__ */ new WeakMap();
    const focus = (target) => target.focus({ preventScroll: true });
    const receiveFocus = () => {
      const target = document.activeElement;
      const scope = target == null ? void 0 : target.closest(modalSelector);
      if (scope && container.contains(scope)) {
        if ((lastFocus == null ? void 0 : lastFocus.isConnected) && !scope.contains(lastFocus)) returnTargets.set(scope, lastFocus);
        ownsFocus = true;
      } else if (target !== document.body) {
        ownsFocus = false;
        outsideFocus = target;
      }
      lastFocus = target;
    };
    const restore = () => {
      const active = document.activeElement;
      if (ownsFocus && (opener == null ? void 0 : opener.isConnected) && (active === document.body || (dialog == null ? void 0 : dialog.contains(active)))) focus(opener);
    };
    const updateDialog = () => {
      var _a, _b;
      if (disposed) return;
      const next = [...container.querySelectorAll(modalSelector)].filter(modalVisible).at(-1);
      setModalActive(Boolean(next));
      if (next === dialog) return;
      if (!next) {
        restore();
        dialog = void 0;
        opener = null;
        ownsFocus = false;
        return;
      }
      const previous = dialog;
      const active = document.activeElement;
      const shouldFocus = !previous || ownsFocus;
      if (!previous) opener = (_a = returnTargets.get(next)) != null ? _a : next.contains(active) ? outsideFocus : active;
      else if (active && previous.contains(active) && !next.contains(active)) returnTargets.set(next, active);
      dialog = next;
      if (next.contains(active)) {
        ownsFocus = true;
        return;
      }
      if (!shouldFocus) return;
      const returning = previous && returnTargets.get(previous);
      if ((returning == null ? void 0 : returning.isConnected) && next.contains(returning)) focus(returning);
      else {
        next.tabIndex = -1;
        focus((_b = modalTabStops(next)[0]) != null ? _b : next);
      }
    };
    const trapTab = (event) => {
      var _a;
      if (event.defaultPrevented || event.key !== "Tab" || !dialog) return;
      const lostToBody = ownsFocus && document.activeElement === document.body;
      if (!dialog.contains(event.target) && !lostToBody) return;
      const stops = modalTabStops(dialog), first = stops[0], last = stops.at(-1);
      const outsideStops = !stops.includes(document.activeElement);
      if (!first || lostToBody || outsideStops || (event.shiftKey ? document.activeElement === first : document.activeElement === last)) {
        event.preventDefault();
        focus((_a = event.shiftKey ? last : first) != null ? _a : dialog);
      }
    };
    document.addEventListener("focusin", receiveFocus);
    document.addEventListener("keydown", trapTab);
    updateDialog();
    const observer = new MutationObserver(updateDialog);
    observer.observe(container, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["role", "aria-modal", "aria-hidden", "hidden", "inert", "class", "style"]
    });
    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener("focusin", receiveFocus);
      document.removeEventListener("keydown", trapTab);
      restore();
    };
  }, [frame]);
  return modalActive;
}
export {
  InstanceProvider,
  useInstanceRole,
  useInstanceTimeZone,
  useModalFocusScope,
  usePageUrlState
};
//# sourceMappingURL=react.js.map