#!/usr/bin/env node
/**
 * MAIR-1387: the published stylesheet renders the components on its own. Each case of
 * src/test-utils/computed-style-cases.cjs is rendered from the built package (dist/index.js) into a
 * static HTML page whose only stylesheet is dist/styles.css (one <link>, as an artifact loads it), opened in
 * Chromium, and every expected value is read with getComputedStyle. It also proves that the cascade the jsdom
 * test plays (src/test-utils/computedStyle.ts) agrees with a browser.
 *
 * Needs a build (`npm run build`) and Playwright with Chromium; without Playwright it says so and exits 0
 * unless `--require-browser` is passed (the design-match job of mairie360/CICD passes it).
 *   node scripts/check-standalone-stylesheet.mjs [--require-browser] [--out <dir>]
 */
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, copyFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const root = resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const requireBrowser = args.includes('--require-browser');
const outIndex = args.indexOf('--out');
const out = resolve(outIndex >= 0 ? args[outIndex + 1] : join(root, '.standalone-stylesheet'));

if (!existsSync(join(root, 'dist/index.js')) || !existsSync(join(root, 'dist/styles.css'))) {
  console.error('dist/index.js or dist/styles.css is missing: run `npm run build` first.');
  process.exit(2);
}

let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  const message = 'Playwright is not installed: the standalone stylesheet check was not run.';
  if (requireBrowser) { console.error(message); process.exit(2); }
  console.log(message);
  process.exit(0);
}

const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const icons = require('lucide-react');
const lib = await import(pathToFileURL(join(root, 'dist/index.js')).href);
const { cases, normalizeColour } = require('../src/test-utils/computed-style-cases.cjs');

mkdirSync(out, { recursive: true });
copyFileSync(join(root, 'dist/styles.css'), join(out, 'styles.css'));
const list = cases(React, lib, icons);
const sections = list.map((c, index) => `<section data-case="${index}">${renderToStaticMarkup(React.createElement('main', null, c.element))}</section>`).join('\n');
writeFileSync(join(out, 'index.html'), `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><title>Feuille publiée seule</title>
<link rel="stylesheet" href="styles.css"></head>
<body class="mairie-ui">
${sections}
</body></html>
`);

// CHROMIUM_PATH: a Chromium other than the one of the installed Playwright (local runs).
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const failures = [];
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' });
  await page.goto(pathToFileURL(join(out, 'index.html')).href);
  const rootSize = await page.evaluate(() => getComputedStyle(document.documentElement).fontSize);
  if (rootSize !== '16px') failures.push(`html font-size: expected 16px, got ${rootSize}`);
  // One evaluation for every check (no await inside the loop).
  const checks = list.flatMap((testCase, index) => testCase.checks.map(check => ({ index, name: testCase.name, ...check, props: Object.keys(check.style) })));
  const values = await page.evaluate(items => items.map(({ index, selector, parent, props }) => {
    const found = document.querySelector(`[data-case="${index}"] ${selector}`);
    const element = parent ? found?.parentElement : found;
    if (!element) return null;
    const style = getComputedStyle(element);
    return Object.fromEntries(props.map(prop => [prop, style.getPropertyValue(prop)]));
  }), checks.map(({ index, selector, parent, props }) => ({ index, selector, parent: Boolean(parent), props })));
  checks.forEach((check, k) => {
    const actual = values[k];
    if (!actual) { failures.push(`${check.name}: ${check.selector} not rendered`); return; }
    for (const [prop, expected] of Object.entries(check.style)) {
      const value = normalizeColour(actual[prop]);
      if (value !== expected) failures.push(`${check.name} ${check.selector} ${prop}: expected ${expected}, got ${value}`);
    }
  });
} finally {
  await browser.close();
}

if (failures.length) {
  console.error(`The published stylesheet does not render the components as expected (${out}/index.html):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log(`dist/styles.css alone renders the ${list.length} cases as expected (${out}/index.html).`);
