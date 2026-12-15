#!/usr/bin/env node
'use strict';
/**
 * MAIR-1387 (postbuild): dist/styles.css, the sheet the fronts and the artifacts load, holds no tag rule
 * outside the framework layers (Tailwind's reset, daisyUI). Same rule as src/__tests__/StylesheetGuard.test.ts.
 */
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { check } = require('./stylesheet-guard.cjs');

const FRAMEWORK_LAYERS = ['theme', 'base', 'properties', 'utilities.daisyui'];
const file = join(__dirname, '..', 'dist', 'styles.css');
const violations = check(readFileSync(file, 'utf8'), { skipLayers: FRAMEWORK_LAYERS, from: file });
if (violations.length) {
  console.error('dist/styles.css styles elements by their tag (move the rule into its component):');
  for (const v of violations) console.error(`- ${v.selector} (${v.tags.join(', ')})${v.layer ? ` in @layer ${v.layer}` : ''}`);
  process.exit(1);
}
console.log('dist/styles.css: no tag rule outside the framework layers.');
