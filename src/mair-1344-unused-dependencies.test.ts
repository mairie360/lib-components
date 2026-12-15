/** @jest-environment node */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Every front installs the runtime dependencies of the library on each `npm ci`: react-icons (about
// 80 MB unpacked) and the dnd-kit 0.0.2 placeholder were declared without any import. The drag and
// drop of the library is @dnd-kit/core and @dnd-kit/sortable, not that package.
const root = join(__dirname, '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const REMOVED = ['react-icons', 'dnd-kit'];

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sources(path);
    return /\.(ts|tsx|js|mjs|cjs)$/.test(name) && !name.startsWith('mair-1344-') ? [path] : [];
  });
}

function imports(code: string, name: string): boolean {
  const escaped = name.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
  return new RegExp(`(?:from\\s*|import\\s*\\(\\s*|require\\s*\\(\\s*|import\\s+)['"]${escaped}(?:/[^'"]*)?['"]`).test(code);
}

describe('MAIR-1344 unused runtime dependencies', () => {
  const code = sources(join(root, 'src')).map((path) => readFileSync(path, 'utf8'));

  it.each(REMOVED)('%s is no longer declared in any dependency field', (name) => {
    for (const field of ['dependencies', 'peerDependencies', 'devDependencies', 'optionalDependencies']) {
      expect(pkg[field]?.[name]).toBeUndefined();
    }
  });

  it.each(REMOVED)('%s is imported nowhere in src', (name) => {
    expect(code.some((source) => imports(source, name))).toBe(false);
  });

  it('the drag and drop packages of the library stay declared', () => {
    expect(pkg.dependencies['@dnd-kit/core']).toBeDefined();
    expect(pkg.dependencies['@dnd-kit/sortable']).toBeDefined();
  });

  it('the import matcher recognises the forms the library uses', () => {
    expect(imports("import { X } from 'react-icons/fa';", 'react-icons')).toBe(true);
    expect(imports('const m = await import("dnd-kit");', 'dnd-kit')).toBe(true);
    expect(imports("import { DndContext } from '@dnd-kit/core';", 'dnd-kit')).toBe(false);
  });
});
