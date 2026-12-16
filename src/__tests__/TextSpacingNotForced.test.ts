import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

// RGAA 10.12 (WCAG 1.4.12): a user must be able to raise line height, letter, word and paragraph spacing.
// Text-spacing tools inject an unlayered `!important` stylesheet, and Tailwind puts its important utilities
// (`!leading-…`) in a cascade layer, where `!important` wins over every unlayered one: a component that forces
// one of these properties ignores the user's spacing (MAIR-1377 page titles, caught by Login's 320px-text-spacing).
const root = join(__dirname, '..');
const forced = /(^|[\s'"`])!(leading|tracking|mb|my|m)-/;

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === '__tests__' || name === 'stories' ? [] : sources(path);
    return /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}

describe('RGAA 10.12: no component forces a text spacing property', () => {
  it('uses no important line-height, letter-spacing or bottom margin utility', () => {
    const offenders = sources(root).flatMap((path) => readFileSync(path, 'utf8').split('\n')
      .map((line, index) => ({ line, index }))
      .filter(({ line }) => forced.test(line))
      .map(({ index }) => `${relative(root, path)}:${index + 1}`));
    expect(offenders).toEqual([]);
  });

  it('detects a forced line height', () => {
    expect(forced.test('className="!text-[length:28px] !leading-[1.25]"')).toBe(true);
    expect(forced.test("'!mb-2'")).toBe(true);
    expect(forced.test('className="!text-[length:28px] leading-[1.25] !font-[650]"')).toBe(false);
  });
});
