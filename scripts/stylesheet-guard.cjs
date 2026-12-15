'use strict';
/**
 * MAIR-1387: a published rule never styles an element by its tag alone. A selector may name a tag
 * (`h1`, `input`, `nav button`) only when a class, an id or an attribute of the same element or of
 * one of its ancestors anchors it to a component (`.app-desktop-navigation nav button`,
 * `[data-m360-component~="Avatar"] img`). `html`, `body` and `:root` are the base: they style the
 * document and never count as an anchor, so `body.mairie-ui main h1` is still a tag rule.
 * `aria-label` is text read by people, not a styling contract: it never anchors either.
 *
 * `check(css, { skipLayers })` returns the violations of a stylesheet; `skipLayers` leaves out the
 * cascade layers of the frameworks (Tailwind's `base` reset) whose rules are not ours.
 */
const postcss = require('postcss');

const BASE_TYPES = new Set(['html', 'body']);
const BASE_PSEUDO = new Set([':root', ':host']);
const NESTED = new Set([':is', ':where', ':matches']);

/** Splits `text` on `separator` at depth 0 (outside parentheses, brackets and strings). */
function splitTopLevel(text, isSeparator) {
  const parts = [];
  let depth = 0; let quote = null; let start = 0;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (quote) { if (c === '\\') i += 1; else if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'") { quote = c; continue; }
    if (c === '\\') { i += 1; continue; }
    if (depth === 0) {
      const length = isSeparator(text, i);
      if (length) { parts.push(text.slice(start, i)); start = i + length; i += length - 1; continue; }
    }
    if (c === '(' || c === '[') depth += 1;
    else if (c === ')' || c === ']') depth -= 1;
  }
  parts.push(text.slice(start));
  return parts;
}

const selectorList = text => splitTopLevel(text, (s, i) => (s[i] === ',' ? 1 : 0)).map(part => part.trim()).filter(Boolean);

/** Compounds of a complex selector, combinators dropped. */
function compounds(selector) {
  const spaced = selector.replace(/\s*([>+~])\s*/g, ' ');
  return splitTopLevel(spaced, (s, i) => (/\s/.test(s[i]) ? 1 : 0)).map(part => part.trim()).filter(Boolean);
}

/** Simple selectors of one compound: `{ type, anchors, nested: [[alternatives]], base }`. */
function parseCompound(compound) {
  const result = { type: null, anchor: false, nested: [], base: false };
  let i = 0;
  const readName = () => { const match = /^-?[_a-zA-Z -￿\\][-\w -￿\\]*|^\*/.exec(compound.slice(i)); return match ? match[0] : ''; };
  while (i < compound.length) {
    const c = compound[i];
    if (c === '.' || c === '#') {
      i += 1;
      // Escaped Tailwind names (`.\[\&_svg\]\:size-4`): read up to the next unescaped delimiter.
      while (i < compound.length && !/[.#[:\s>+~]/.test(compound[i])) i += compound[i] === '\\' ? 2 : 1;
      result.anchor = true;
    } else if (c === '[') {
      const end = splitTopLevel(compound.slice(i + 1), (s, j) => (s[j] === ']' ? 1 : 0))[0].length + i + 1;
      const attribute = compound.slice(i + 1, end).trim();
      if (!/^aria-label\b/.test(attribute)) result.anchor = true;
      i = end + 1;
    } else if (c === ':') {
      const element = compound[i + 1] === ':';
      i += element ? 2 : 1;
      const name = readName();
      i += name.length;
      let args = null;
      if (compound[i] === '(') {
        const inner = splitTopLevel(compound.slice(i + 1), (s, j) => (s[j] === ')' ? 1 : 0))[0];
        args = inner; i += inner.length + 2;
      }
      const pseudo = `:${name}`;
      if (!element && BASE_PSEUDO.has(pseudo)) result.base = true;
      if (!element && NESTED.has(pseudo) && args) result.nested.push(selectorList(args));
    } else {
      const name = readName();
      if (!name) { i += 1; continue; }
      result.type = name.toLowerCase();
      i += name.length;
    }
  }
  if (result.type && BASE_TYPES.has(result.type)) result.base = true;
  return result;
}

/** True when every alternative of a nested list is itself anchored without a tag of its own. */
const anchoringAlternatives = alternatives => alternatives.every(alternative => {
  const parts = compounds(alternative);
  return parts.length === 1 && (() => { const p = parseCompound(parts[0]); return p.anchor && !p.type; })();
});

/** Unanchored tags of one selector, given whether an ancestor already anchors it. */
function unanchoredTags(selector, anchored = false) {
  const found = [];
  let context = anchored;
  for (const compound of compounds(selector)) {
    const parsed = parseCompound(compound);
    if (parsed.base) continue;
    const own = parsed.anchor || parsed.nested.some(anchoringAlternatives);
    if (parsed.type && parsed.type !== '*' && !own && !context) found.push(parsed.type);
    for (const alternatives of parsed.nested) {
      if (anchoringAlternatives(alternatives)) continue;
      for (const alternative of alternatives) found.push(...unanchoredTags(alternative, context || own));
    }
    context = context || own;
  }
  return [...new Set(found)];
}

function layerOf(node) {
  const names = [];
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (parent.type === 'atrule' && parent.name === 'layer') names.unshift(parent.params.trim());
  }
  return names.join('.');
}

function insideKeyframes(node) {
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (parent.type === 'atrule' && /keyframes$/.test(parent.name)) return true;
  }
  return false;
}

/** Violations of a stylesheet: `{ selector, tags, layer, line }`. */
function check(css, { skipLayers = [], from = 'styles.css' } = {}) {
  const violations = [];
  postcss.parse(css, { from }).walkRules(rule => {
    if (insideKeyframes(rule)) return;
    const layer = layerOf(rule);
    if (skipLayers.some(skipped => layer === skipped || layer.startsWith(`${skipped}.`))) return;
    for (const selector of selectorList(rule.selector)) {
      const tags = unanchoredTags(selector);
      if (tags.length) violations.push({ selector, tags, layer, line: rule.source && rule.source.start && rule.source.start.line });
    }
  });
  return violations;
}

module.exports = { check, unanchoredTags };
