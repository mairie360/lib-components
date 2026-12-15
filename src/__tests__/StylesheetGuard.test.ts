/**
 * @jest-environment node
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import postcss from 'postcss';
// eslint-disable-next-line @typescript-eslint/no-require-imports -- shared with the postbuild check of dist/styles.css
const { check, unanchoredTags } = require('../../scripts/stylesheet-guard.cjs');

/*
 * MAIR-1387: the published stylesheet styles the document (html, body) and the lib's components, never an
 * element by its tag alone: `main h1`, `header > div > button svg` or `input` made a component render
 * differently from one page to the next. The framework layers (Tailwind's reset, daisyUI) are not ours.
 */
const FRAMEWORK_LAYERS = ['theme', 'base', 'properties', 'utilities.daisyui'];
const root = process.cwd();

describe('MAIR-1387 stylesheet guard', () => {
  it.each([
    ['body.mairie-ui main h1', ['main', 'h1']],
    ['body.mairie-ui header > div > button svg', ['header', 'div', 'button', 'svg']],
    ['body.mairie-ui :where(button, input)', ['button', 'input']],
    ['body.mairie-ui [aria-label="Navigation principale"] nav button', ['nav', 'button']],
    ['input:not([type="checkbox"])', ['input']],
  ])('flags the tag rule %s', (selector, tags) => {
    expect(unanchoredTags(selector)).toEqual(tags);
  });

  it.each([
    'html[data-theme="dark"] body.mairie-ui',
    'body.mairie-ui :focus-visible',
    '.app-desktop-navigation nav button[aria-current="page"]::before',
    '[data-m360-component~="PageHero"] p',
    'body.mairie-ui :is(button, a, [role="button"]):is([class~="bg-[#2da44e]"])',
    '.mairie-data-table tbody tr:hover button',
  ])('accepts %s, anchored by a class, an attribute or the base', selector => {
    expect(unanchoredTags(selector)).toEqual([]);
  });

  it('finds no tag rule in the theme sheet, base layers included', () => {
    const css = readFileSync(resolve(root, 'src/styles/municipal-theme.css'), 'utf8');
    expect(check(css)).toEqual([]);
  });

  it('finds no tag rule in the built stylesheet outside the framework layers', () => {
    // The `build:css` command itself (Tailwind cannot load inside Jest's module sandbox).
    const output = join(mkdtempSync(join(tmpdir(), 'stylesheet-guard-')), 'styles.css');
    execFileSync(process.execPath, [resolve(root, 'node_modules/postcss-cli/index.js'), 'src/app/globals.css', '-o', output], { cwd: root, stdio: 'pipe' });
    const css = readFileSync(output, 'utf8');
    expect(check(css, { skipLayers: FRAMEWORK_LAYERS }).map((v: { selector: string }) => v.selector)).toEqual([]);
  }, 60_000);

  it('sets no font-size on html', () => {
    const css = readFileSync(resolve(root, 'src/styles/municipal-theme.css'), 'utf8');
    const sizes: string[] = [];
    postcss.parse(css).walkRules(rule => {
      if (!/(^|[\s,(])html\b/.test(rule.selector) || /\bbody\b/.test(rule.selector)) return;
      rule.walkDecls('font-size', decl => { sizes.push(`${rule.selector} { font-size: ${decl.value} }`); });
    });
    expect(sizes).toEqual([]);
  });
});
