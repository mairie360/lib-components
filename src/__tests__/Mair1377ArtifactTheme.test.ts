import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// MAIR-1377: the global rules of the shared theme follow the artifact « Front unique Mairie360 ».
// jsdom computes no cascade from this stylesheet, so its rules are read as text.
const css = readFileSync(join(__dirname, '../styles/municipal-theme.css'), 'utf8');
const rule = (selector: string) => {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`no rule for ${selector}`);
  return css.slice(start, css.indexOf('}', start) + 1);
};

describe('MAIR-1377 global rules of municipal-theme.css', () => {
  it('keeps the browser base size: 16 px, never 17 px', () => {
    expect(rule('html:has(body.mairie-ui)')).toContain('font-size: 16px;');
    expect(css).not.toMatch(/html[^{]*\{[^}]*font-size: 17px/);
  });

  it('draws page titles at 28 px, weight 650, and their subtitle at 14 px', () => {
    // MAIR-1307: the size of a legacy h1 / subtitle only; a library Text keeps the size of its classes.
    expect(rule('body.mairie-ui main h1')).toContain('font-weight: 650; letter-spacing: -0.015em;');
    expect(rule('body.mairie-ui main h1:not([data-m360-component~="Text"])')).toContain('font-size: 28px; line-height: 1.25;');
    expect(rule('body.mairie-ui main h1 + p:not([data-m360-component~="PageHero"] p):not([data-m360-component~="Text"])')).toContain('font-size: 14px;');
    expect(css).not.toMatch(/font-weight: 750/);
    expect(css).not.toMatch(/main h1 \{ font-size: 36px/);
  });

  it('sizes controls at 40 px (the control scale), not 44 px', () => {
    expect(css).not.toMatch(/select\) \{ min-height: 44px/);
    expect(css).toMatch(/main :is\(input:not\(\[type="checkbox"\]\):not\(\[type="radio"\]\):not\(\[type="file"\]\), select\) \{ min-height: var\(--mairie-control-m\); \}/);
    expect(css).toContain('--mairie-control-m: 40px;');
  });

  it('writes the account name at 14 px, not 17 px', () => {
    expect(rule('body.mairie-ui header [data-slot="dropdown-menu"] > button:not([data-m360-component~="Button"])')).toContain('font-size: var(--mairie-text-s);');
    expect(css).not.toContain('font-size: 17px');
  });

  it('uses the artifact shadow (6 %) and tinted avatar surfaces', () => {
    expect(css).toContain('--mairie-shadow: 0 2px 12px rgb(23 32 51 / 6%);');
    for (const colour of ['dashboard', 'projects', 'calendar', 'messaging', 'training']) {
      expect(css.match(new RegExp(`--mairie-avatar-${colour}-background: #[0-9a-f]{6};`, 'g'))).toHaveLength(2);
    }
  });

  it('places the top bar search on the page background with the light border', () => {
    expect(css).toMatch(/header input\[data-header-search\]\[data-header-search\][^{]*\{[^}]*background-color: var\(--mairie-background\); border-color: var\(--mairie-border\); border-radius: var\(--mairie-radius-m\);/);
  });
});
