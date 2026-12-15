import React from 'react';
import { render } from '@testing-library/react';
import * as icons from 'lucide-react';

import * as lib from '../index';
import { computed, loadStylesheetFor } from '../test-utils/computedStyle';
// eslint-disable-next-line @typescript-eslint/no-require-imports -- shared with scripts/check-standalone-stylesheet.mjs
const { cases, normalizeColour } = require('../test-utils/computed-style-cases.cjs');

/*
 * MAIR-1387: the values each component renders with, read through the cascade of the published stylesheet
 * (src/test-utils/computedStyle.ts). The expected values live in src/test-utils/computed-style-cases.cjs, which the
 * Chromium check of the built sheet reads too (scripts/check-standalone-stylesheet.mjs).
 */

interface Check { selector: string; parent?: boolean; style: Record<string, string> }
interface Case { name: string; element: React.ReactElement; checks: Check[] }

afterEach(() => { document.body.className = ''; });

describe('MAIR-1387 document base', () => {
  it('keeps the root text size at 16 px: no rule of the lib sets it', async () => {
    document.body.className = 'mairie-ui';
    render(<main><p>texte</p></main>);
    await loadStylesheetFor(document.body);
    expect(computed(document.documentElement, 'font-size')).toBe('16px');
    expect(computed(document.body, 'font-size')).toBe('16px');
    expect(normalizeColour(computed(document.body, 'color'))).toBe('#383f51');
  });
});

describe('MAIR-1387 computed style of the components', () => {
  it.each((cases(React, lib, icons) as Case[]).map(c => [c.name, c] as const))('%s', async (_name, testCase) => {
    document.body.className = 'mairie-ui';
    render(<main>{testCase.element}</main>);
    await loadStylesheetFor(document.body);
    for (const check of testCase.checks) {
      const found = document.querySelector(check.selector);
      const element = check.parent ? found?.parentElement : found;
      expect(element).toBeTruthy();
      const actual = Object.fromEntries(Object.keys(check.style).map(prop => [prop, normalizeColour(computed(element!, prop))]));
      expect({ selector: check.selector, ...actual }).toEqual({ selector: check.selector, ...check.style });
    }
  });
});
