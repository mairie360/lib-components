/**
 * MAIR-1387: the value a browser applies to a property of a rendered component, for the computed style
 * tests. jsdom has no cascade engine worth testing against (no layers, no specificity, no var()), so this
 * module plays the cascade itself: the published stylesheet (Tailwind + the theme, compiled for the classes
 * of the rendered tree, nesting flattened by lightningcss), cascade layers and `!important`, specificity,
 * source order, the inline `style` React writes, inheritance, `var()` and the `calc()` of lengths.
 * Media queries are read for a 1440 × 900 desktop viewport in the light theme, motion allowed. State
 * pseudo-classes (`:hover`, `:focus-visible`) never match: the values are those of the resting component.
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import postcss, { type AtRule, type Rule } from 'postcss';
import { compile } from 'tailwindcss';

const ROOT = process.cwd();
const VIEWPORT_WIDTH = 1440;
const ROOT_FONT_SIZE = 16;
const LAYERS = ['theme', 'base', 'components', 'utilities'];
const INHERITED = new Set(['color', 'font-size', 'font-weight', 'font-family', 'line-height', 'letter-spacing', 'text-align', 'visibility', 'white-space', 'cursor', 'text-transform']);

interface Declaration { value: string; important: boolean; priority: number[] }
interface CompiledRule { selector: string; specificity: number[]; layer: number; order: number; declarations: Array<{ prop: string; value: string; important: boolean }> }

let rules: CompiledRule[] = [];

const loadStylesheet = async (id: string, base: string) => {
  const path = id === 'tailwindcss' ? resolve(ROOT, 'node_modules/tailwindcss/index.css')
    : id.startsWith('tailwindcss/') ? resolve(ROOT, 'node_modules', `${id}.css`)
      : resolve(base, id);
  return { path, base: dirname(path), content: readFileSync(path, 'utf8') };
};

/** Classes of the elements under `root` (the candidates Tailwind compiles utilities for). */
function candidates(root: Element) {
  const found = new Set<string>();
  for (const element of [root, ...Array.from(root.querySelectorAll('[class]'))]) {
    const value = element.getAttribute('class');
    if (value) for (const token of value.split(/\s+/)) if (token) found.add(token);
  }
  return [...found];
}

/** Compiles `src/app/globals.css` (daisyUI left out: no lib component uses it) for the classes under `root`. */
export async function loadStylesheetFor(root: Element = document.body) {
  const globals = readFileSync(resolve(ROOT, 'src/app/globals.css'), 'utf8').replace(/@plugin "daisyui"\s*\{[^}]*\}/, '');
  const compiler = await compile(globals, { base: resolve(ROOT, 'src/app'), loadStylesheet });
  // eslint-disable-next-line @typescript-eslint/no-require-imports -- native module, loaded only by the tests
  const { transform } = require('lightningcss') as typeof import('lightningcss');
  const flat = transform({ filename: 'styles.css', code: Buffer.from(compiler.build(candidates(root))), targets: { chrome: 100 << 16 } }).code.toString();
  rules = [];
  let order = 0;
  postcss.parse(flat).walkRules((rule: Rule) => {
    if (!applies(rule)) return;
    const layer = layerOf(rule);
    const declarations: CompiledRule['declarations'] = [];
    rule.each(node => { if (node.type === 'decl') declarations.push({ prop: node.prop, value: node.value, important: node.important === true }); });
    for (const selector of splitList(rule.selector)) {
      if (/::|:(hover|focus|focus-visible|focus-within|active|visited|checked|disabled|invalid|placeholder-shown|target|open)\b/.test(selector)) continue;
      rules.push({ selector, specificity: specificity(selector), layer, order: order++, declarations });
    }
  });
}

function applies(rule: Rule) {
  for (let parent = rule.parent; parent && parent.type !== 'root'; parent = parent.parent) {
    if (parent.type !== 'atrule') continue;
    const at = parent as AtRule;
    if (/keyframes$/.test(at.name)) return false;
    if (at.name === 'media' && !mediaMatches(at.params)) return false;
  }
  return true;
}

function mediaMatches(query: string) {
  return query.split(',').some(alternative => {
    const text = alternative.trim();
    if (/^not\b/.test(text) || /\bprint\b/.test(text)) return false;
    for (const [, feature, value] of text.matchAll(/\(\s*([\w-]+)\s*:\s*([^)]+)\)/g)) {
      const px = Number.parseFloat(value) * (/rem|em/.test(value) ? ROOT_FONT_SIZE : 1);
      if (feature === 'min-width' && VIEWPORT_WIDTH < px) return false;
      if (feature === 'max-width' && VIEWPORT_WIDTH > px) return false;
      if (feature === 'prefers-color-scheme' && value.trim() !== 'light') return false;
      if (feature === 'prefers-reduced-motion' && value.trim() !== 'no-preference') return false;
      if ((feature === 'hover' && value.trim() !== 'hover') || (feature === 'pointer' && value.trim() !== 'fine')) return false;
    }
    for (const [, operator, amount, unit] of Array.from(text.matchAll(/\(\s*width\s*([<>]=?)\s*([\d.]+)(px|rem)\s*\)/g))) {
      const px = Number(amount) * (unit === 'rem' ? ROOT_FONT_SIZE : 1);
      if ((operator.startsWith('>') && VIEWPORT_WIDTH < px) || (operator.startsWith('<') && VIEWPORT_WIDTH > px)) return false;
    }
    return true;
  });
}

function layerOf(rule: Rule) {
  for (let parent = rule.parent; parent && parent.type !== 'root'; parent = parent.parent) {
    if (parent.type === 'atrule' && (parent as AtRule).name === 'layer') {
      const index = LAYERS.indexOf((parent as AtRule).params.trim().split('.')[0]);
      return index === -1 ? LAYERS.length - 1 : index;
    }
  }
  return LAYERS.length;
}

function splitList(text: string) {
  const parts: string[] = [];
  let depth = 0; let start = 0;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (c === '\\') { i += 1; continue; }
    if (c === '(' || c === '[') depth += 1;
    else if (c === ')' || c === ']') depth -= 1;
    else if (c === ',' && depth === 0) { parts.push(text.slice(start, i).trim()); start = i + 1; }
  }
  parts.push(text.slice(start).trim());
  return parts.filter(Boolean);
}

/** [ids, classes + attributes + pseudo-classes, types] of one selector (`:where` counts 0, `:is`/`:not`/`:has` their most specific argument). */
export function specificity(selector: string): number[] {
  const total = [0, 0, 0];
  let i = 0;
  const add = (value: number[]) => value.forEach((n, k) => { total[k] += n; });
  while (i < selector.length) {
    const c = selector[i];
    if (c === '\\') { i += 2; continue; }
    if (c === '#') { total[0] += 1; i += 1; while (i < selector.length && /[-\w\\]/.test(selector[i])) i += selector[i] === '\\' ? 2 : 1; continue; }
    if (c === '.') { total[1] += 1; i += 1; while (i < selector.length && !/[.#[:\s>+~(),]/.test(selector[i])) i += selector[i] === '\\' ? 2 : 1; continue; }
    if (c === '[') { total[1] += 1; let depth = 1; i += 1; while (i < selector.length && depth) { if (selector[i] === '\\') i += 1; else if (selector[i] === '[') depth += 1; else if (selector[i] === ']') depth -= 1; i += 1; } continue; }
    if (c === ':') {
      const element = selector[i + 1] === ':';
      i += element ? 2 : 1;
      const name = /^[-\w]+/.exec(selector.slice(i))?.[0] ?? '';
      i += name.length;
      let args: string | null = null;
      if (selector[i] === '(') {
        let depth = 1; const start = i + 1; i += 1;
        while (i < selector.length && depth) { if (selector[i] === '\\') i += 1; else if (selector[i] === '(') depth += 1; else if (selector[i] === ')') depth -= 1; i += 1; }
        args = selector.slice(start, i - 1);
      }
      if (element) total[2] += 1;
      else if (name === 'where') { /* 0 */ } else if (['is', 'not', 'has', 'matches'].includes(name) && args) {
        add(splitList(args).map(specificity).reduce((best, next) => (compare(next, best) > 0 ? next : best), [0, 0, 0]));
      } else total[1] += 1;
      continue;
    }
    if (/[a-zA-Z]/.test(c)) { total[2] += 1; while (i < selector.length && /[-\w]/.test(selector[i])) i += 1; continue; }
    i += 1;
  }
  return total;
}

function compare(a: number[], b: number[]) {
  for (let k = 0; k < Math.max(a.length, b.length); k += 1) if ((a[k] ?? 0) !== (b[k] ?? 0)) return (a[k] ?? 0) - (b[k] ?? 0);
  return 0;
}

function matches(element: Element, selector: string) {
  try { return element.matches(selector); } catch { return false; }
}

/** The declaration of `prop` that wins the cascade on `element`, or undefined. */
function cascaded(element: Element, prop: string): Declaration | undefined {
  let winner: Declaration | undefined;
  const consider = (candidate: Declaration) => { if (!winner || compare(candidate.priority, winner.priority) > 0) winner = candidate; };
  for (const rule of rules) {
    const declared = rule.declarations.filter(d => d.prop === prop);
    if (!declared.length || !matches(element, rule.selector)) continue;
    for (const d of declared) {
      // Normal: layer order, unlayered last. Important: reversed, the first layer wins and unlayered is weakest.
      const layerRank = d.important ? LAYERS.length - rule.layer : rule.layer;
      consider({ value: d.value, important: d.important, priority: [d.important ? 2 : 0, layerRank, 0, ...rule.specificity, rule.order] });
    }
  }
  const inline = (element as HTMLElement).style?.getPropertyValue(prop);
  if (inline) {
    const important = (element as HTMLElement).style.getPropertyPriority(prop) === 'important';
    consider({ value: inline, important, priority: [important ? 3 : 1, 0, 0, 0, 0, 0, 0] });
  }
  return winner;
}

function customProperty(element: Element | null, name: string): string | undefined {
  for (let current = element; current; current = current.parentElement) {
    const declaration = cascaded(current, name);
    if (declaration) return declaration.value.trim();
  }
  for (const rule of rules) {
    if (!/^(:root|:host|html)\b/.test(rule.selector)) continue;
    const found = rule.declarations.find(d => d.prop === name);
    if (found && matches(document.documentElement, rule.selector)) return found.value.trim();
  }
  return undefined;
}

/** Replaces every var() of `value` with the custom property it names (or its fallback), recursively. */
function substitute(element: Element, value: string, depth = 0): string {
  if (depth > 20) return value;
  const start = value.indexOf('var(');
  if (start === -1) return value;
  let depthParens = 1; let i = start + 4;
  while (i < value.length && depthParens) { if (value[i] === '(') depthParens += 1; else if (value[i] === ')') depthParens -= 1; i += 1; }
  const inside = value.slice(start + 4, i - 1);
  const comma = splitList(inside);
  const name = comma[0].trim();
  const fallback = inside.includes(',') ? inside.slice(inside.indexOf(',') + 1).trim() : undefined;
  const found = customProperty(element, name);
  const replacement = found !== undefined && found !== '' ? substitute(element, found, depth + 1) : fallback !== undefined ? substitute(element, fallback, depth + 1) : '';
  return substitute(element, value.slice(0, start) + replacement + value.slice(i), depth + 1);
}

/** Pixels of a length (`12px`, `0.25rem`, `1.5em`), `em` against `emBase`. */
function pixels(token: string, emBase: number): number | undefined {
  const match = /^(-?[\d.]+)(px|rem|em)?$/.exec(token.trim());
  if (!match) return undefined;
  const n = Number(match[1]);
  return match[2] === 'rem' ? n * ROOT_FONT_SIZE : match[2] === 'em' ? n * emBase : n;
}

/** Evaluates the `calc()` of lengths and numbers Tailwind writes (`calc(0.25rem * 9)`, `calc(1 / 0.75)`). */
function evaluate(expression: string, emBase: number): { value: number; unit: 'px' | '' } | undefined {
  if (/infinity/.test(expression)) return undefined;
  const tokens = expression.replace(/calc\(/g, '(').match(/-?[\d.]+(?:px|rem|em)?|[()*/+-]/g);
  if (!tokens) return undefined;
  let position = 0; let unit: 'px' | '' = '';
  const primary = (): number => {
    const token = tokens[position++];
    if (token === '(') { const v = sum(); position += 1; return v; }
    if (/(px|rem|em)$/.test(token)) unit = 'px';
    const value = pixels(token, emBase);
    if (value === undefined) throw new Error('not a length');
    return value;
  };
  const product = (): number => { let v = primary(); while (tokens[position] === '*' || tokens[position] === '/') { const op = tokens[position++]; const r = primary(); v = op === '*' ? v * r : v / r; } return v; };
  const sum = (): number => { let v = product(); while (tokens[position] === '+' || tokens[position] === '-') { const op = tokens[position++]; const r = product(); v = op === '+' ? v + r : v - r; } return v; };
  try { return { value: sum(), unit }; } catch { return undefined; }
}

const round = (n: number) => Math.round(n * 1000) / 1000;

/** The value `prop` renders with on `element`: lengths in px, colours and keywords as written once var() is resolved. */
export function computed(element: Element, prop: string): string {
  let declaration = cascaded(element, prop);
  // `background: <colour>` (React's inline shorthand) sets the colour when no longhand wins.
  if (!declaration && prop === 'background-color') {
    const shorthand = cascaded(element, 'background');
    if (shorthand && !/url\(|gradient/.test(shorthand.value)) declaration = shorthand;
  }
  let value = declaration?.value;
  if ((value === undefined || value === 'inherit') && INHERITED.has(prop)) return element.parentElement ? computed(element.parentElement, prop) : initial(prop);
  if (value === undefined) return initial(prop);
  value = substitute(element, value).trim();
  const parentFont = element.parentElement ? Number.parseFloat(computed(element.parentElement, 'font-size')) : ROOT_FONT_SIZE;
  const emBase = prop === 'font-size' ? parentFont : Number.parseFloat(computed(element, 'font-size'));
  if (prop === 'font-size' && /%$/.test(value)) return `${round(parentFont * Number.parseFloat(value) / 100)}px`;
  if (prop === 'line-height' && /^[\d.]+$/.test(value)) return `${round(Number(value) * emBase)}px`;
  if (/calc\(|^-?[\d.]+(px|rem|em)$/.test(value) && !/\s(?![^(]*\))/.test(value.replace(/^calc\((.*)\)$/, '($1)'))) {
    const result = evaluate(value, emBase);
    if (result) return result.unit === 'px' || prop.match(/size|height|width|radius|padding|margin|gap|spacing|inset/) ? `${round(result.value)}px` : String(round(result.value));
  }
  return value;
}

function initial(prop: string) {
  if (prop === 'font-size') return `${ROOT_FONT_SIZE}px`;
  if (prop === 'font-weight') return '400';
  if (prop === 'line-height') return 'normal';
  return '';
}
