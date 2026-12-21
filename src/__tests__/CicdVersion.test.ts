import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const readWorkflow = (name: string): string =>
  readFileSync(resolve(process.cwd(), '.github/workflows', name), 'utf8');

const atLeast = (version: string, min: number[]): boolean => {
  const parts = version.slice(1).split('.').map(Number);
  for (let i = 0; i < min.length; i += 1) {
    if (parts[i] !== min[i]) return parts[i] > min[i];
  }
  return true;
};

// A mairie360/CICD pin is a commit SHA followed by its release tag in a comment (MAIR-1304).
const PIN = '([0-9a-f]{40})"? # (v\\d+\\.\\d+\\.\\d+)';
const pinOf = (text: string, prefix: string): { sha: string; tag: string } | undefined => {
  const match = new RegExp(`${prefix}"?${PIN}`).exec(text);
  return match ? { sha: match[1], tag: match[2] } : undefined;
};

it('loads composite security and release actions from the same published commit as the reusable workflow', () => {
  const workflow = readWorkflow('cicd.yaml');
  const reusable = pinOf(workflow, 'uses:\\s*mairie360/CICD/\\.github/workflows/front-libs-cicd\\.yml@');
  const actions = pinOf(workflow, 'cicd_version:\\s*');
  expect(reusable).toBeDefined();
  expect(actions).toEqual(reusable);
});

it('MAIR-1304: every mairie360/CICD reference is a commit SHA with its release tag in a comment', () => {
  const files = readdirSync(resolve(process.cwd(), '.github/workflows')).filter((name) => /\.ya?ml$/.test(name));
  const references = files.flatMap((name) =>
    readWorkflow(name)
      .split('\n')
      .filter((line) => /mairie360\/CICD\/\.github\/workflows\/|^\s*cicd_version:/.test(line))
      .map((line) => ({ name, line: line.trim() })),
  );
  expect(references.length).toBeGreaterThan(0);
  for (const { name, line } of references) {
    expect({ name, pinned: new RegExp(`(@|: ")${PIN}$`).test(line), line }).toEqual({ name, pinned: true, line });
  }
});

// MAIR-771: the GDPR pull request checklist runs on the same CICD release as the rest of the
// pipeline, and that release carries the GDPR controls (v4.12.0 or later).
it('MAIR-771: the GDPR checklist calls the same CICD release as the pipeline, v4.12.0 or later', () => {
  const pipeline = pinOf(readWorkflow('cicd.yaml'), 'front-libs-cicd\\.yml@')?.tag;
  const gdpr = readWorkflow('gdpr-pr.yml');
  const reusable = pinOf(gdpr, 'gdpr-pr-cicd\\.yml@')?.tag;
  const input = pinOf(gdpr, 'cicd_version:\\s*')?.tag;
  expect(pipeline).toBeDefined();
  expect([reusable, input]).toEqual([pipeline, pipeline]);
  expect(atLeast(pipeline as string, [4, 12, 0])).toBe(true);
});

it('MAIR-1374: the RGAA rate gate is an active setting under the measured rate (36.2 %), never above 100', () => {
  const active = readWorkflow('cicd.yaml')
    .split('\n')
    .filter((line) => !line.trim().startsWith('#'))
    .map((line) => /^\s+rgaa_min_rate:\s*(\S+)\s*(?:#.*)?$/.exec(line))
    .filter((match): match is RegExpExecArray => match !== null);
  expect(active).toHaveLength(1);
  expect(active[0][1]).toMatch(/^\d+(\.\d+)?$/);
  const value = Number(active[0][1]);
  expect(value).toBeGreaterThan(0);
  expect(value).toBeLessThanOrEqual(36.2);
  expect(value).toBeLessThanOrEqual(100);
});
