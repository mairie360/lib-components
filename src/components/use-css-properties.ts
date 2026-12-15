'use client';

import React from 'react';

/** CSS declarations keyed by camelCase property or `--custom-property` name; empty values are skipped. */
export type CssProperties = Record<string, string | number | null | undefined | false>;

const unitless = new Set(['zIndex', 'opacity', 'fillOpacity', 'strokeOpacity', 'flexGrow', 'flexShrink', 'order', 'lineHeight', 'fontWeight', 'gridColumnStart', 'gridRowStart']);
const cssName = (name: string) => (name.startsWith('--') ? name : name.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`));
const cssValue = (name: string, value: string | number) => (typeof value === 'number' && !unitless.has(name) && !name.startsWith('--') ? `${value}px` : String(value));

/** Sets the declarations on the element through the CSSOM and removes the ones it set before and no longer gets. */
export function applyCssProperties(node: Element, properties: CssProperties, previous: Iterable<string> = []): Set<string> {
  const style = (node as HTMLElement | SVGElement).style;
  const applied = new Set<string>();
  if (!style) return applied;
  for (const [name, value] of Object.entries(properties)) {
    if (value === undefined || value === null || value === false || value === '') continue;
    const property = cssName(name);
    style.setProperty(property, cssValue(name, value));
    applied.add(property);
  }
  for (const property of previous) if (!applied.has(property)) style.removeProperty(property);
  return applied;
}

function assignRef<T>(ref: React.Ref<T> | undefined, node: T | null) {
  if (typeof ref === 'function') ref(node);
  else if (ref) (ref as React.MutableRefObject<T | null>).current = node;
}

/**
 * Data-driven geometry and colours (a percentage, a position, a colour that comes
 * with the data) cannot be a finite set of classes. The Content-Security-Policy
 * refuses `style` attributes in the HTML (`style-src-attr 'none'`), but not
 * declarations set from script through the CSSOM: this ref callback sets them on
 * the element once it is mounted, and again whenever they change. The server
 * render therefore shows the element without them until hydration; keep this for
 * values that have no class equivalent.
 */
export function useCssProperties<T extends Element>(properties: CssProperties, forwarded?: React.Ref<T>): React.RefCallback<T> {
  const applied = React.useRef<Set<string>>(new Set());
  const key = JSON.stringify(properties);
  return React.useCallback((node: T | null) => {
    if (node) applied.current = applyCssProperties(node, JSON.parse(key) as CssProperties, applied.current);
    assignRef(forwarded, node);
  }, [key, forwarded]);
}

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect;

/**
 * Same as `useCssProperties` for a list rendered by `map` (hooks cannot run per item):
 * the ref goes on the parent and `properties[index]` is set on its child element at
 * `index`, after every render (children may be added, removed or reordered).
 */
export function useChildrenCssProperties<T extends Element>(properties: CssProperties[]): React.RefObject<T | null> {
  const parent = React.useRef<T | null>(null);
  const applied = React.useRef(new WeakMap<Element, Set<string>>());
  useIsomorphicLayoutEffect(() => {
    if (!parent.current) return;
    Array.from(parent.current.children).forEach((child, index) => {
      applied.current.set(child, applyCssProperties(child, properties[index] ?? {}, applied.current.get(child)));
    });
  });
  return parent;
}
