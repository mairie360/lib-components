import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// MAIR-1377: the global rules of the shared theme follow the artifact « Front unique Mairie360 ».
// jsdom computes no cascade from this stylesheet, so its rules are read as text.
// MAIR-1387: the sheet styles no element by its tag alone, so the values MAIR-1377 gave to `main h1`, `main input`
// or `header …` live on the components: PageTitle / PageHeader (28 px title, 14 px subtitle, Text and PageHeader
// tests), the controls (`--mairie-control-m`, ComputedStyle test), the Header account pill and its search (Header
// tests). This file keeps the global values of the sheet.
const css = readFileSync(join(__dirname, '../styles/municipal-theme.css'), 'utf8');
const source = (path: string) => readFileSync(join(__dirname, '..', path), 'utf8');

describe('MAIR-1377 global rules of municipal-theme.css', () => {
  it('keeps the browser base size: no font-size on html, never 17 px', () => {
    expect(css).not.toMatch(/(^|\n)html[^{]*\{[^}]*font-size/);
    expect(css).not.toContain('font-size: 17px');
  });

  it('leaves page titles and subtitles to their components, not to a `main h1` rule', () => {
    expect(css).not.toMatch(/main h1/);
    expect(css).not.toMatch(/font-weight: 750/);
    expect(source('components/Text/Text.tsx')).toContain('!text-[length:28px] !leading-[1.25] tracking-[-0.015em]');
  });

  it('sizes controls on the 40 px control scale, not 44 px', () => {
    expect(css).toContain('--mairie-control-m: 40px;');
    expect(css).not.toMatch(/select\) \{ min-height: 44px/);
  });

  it('writes the account name at 14 px in a 42 px pill, without a chevron', () => {
    const header = source('components/Header/Header.tsx');
    expect(header).toContain('rounded-full');
    expect(header).toContain('min-h-[42px]');
    expect(header).toContain('font-semibold text-[length:var(--mairie-text-s)]');
    expect(header).not.toContain('ChevronDown');
    expect(header).not.toContain('text-[17px]');
  });

  it('uses the artifact shadow (6 %) and tinted avatar surfaces', () => {
    expect(css).toContain('--mairie-shadow: 0 2px 12px rgb(23 32 51 / 6%);');
    for (const colour of ['dashboard', 'projects', 'calendar', 'messaging', 'training']) {
      expect(css.match(new RegExp(`--mairie-avatar-${colour}-background: #[0-9a-f]{6};`, 'g'))).toHaveLength(2);
    }
  });

  it('places the top bar search on the page background with the light border, through its own classes', () => {
    const search = source('components/Header/components/HeaderSearch/HeaderSearch.tsx');
    expect(search).toContain('rounded-[var(--mairie-radius-m)] border border-[var(--mairie-border)] bg-[var(--mairie-background)]');
    expect(css).not.toMatch(/header input/);
  });
});
