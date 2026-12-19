import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-vite';

// Components reach the kit through the published entries; inside the repo the
// Storybook Vite build maps them to src/kit, like the Jest moduleNameMapper (MAIR-608).
// MAIR-1374: the `react` entry is a .tsx file (no story imported a component that reads it until AccessibleShell).
const kit = (name: string, extension = 'ts') => fileURLToPath(new URL(`../src/kit/${name}.${extension}`, import.meta.url));

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-onboarding",
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-docs"
  ],
  "framework": {
    "name": "@storybook/react-vite",
    "options": {}
  },
  "staticDirs": [
    "../public"
  ],
  viteFinal: async (config) => ({
    ...config,
    // Same JSX transform as tsup.config.ts (the published build): tsconfig keeps `jsx: preserve` for
    // Next.js, and without this the static Storybook compiled stories and components with classic
    // React.createElement calls, so every file writing JSX without importing React rendered
    // "React is not defined" (MAIR-316: 22 stories, which the RGAA job could not check).
    esbuild: { ...config.esbuild, jsx: 'automatic' },
    resolve: {
      ...config.resolve,
      alias: [
        ...(Array.isArray(config.resolve?.alias) ? config.resolve.alias : Object.entries(config.resolve?.alias ?? {}).map(([find, replacement]) => ({ find, replacement }))),
        { find: '@mairie360/lib-components/shared', replacement: kit('shared') },
        { find: '@mairie360/lib-components/react', replacement: kit('react', 'tsx') },
        { find: '@mairie360/lib-components/theme', replacement: kit('theme') },
      ],
    },
  }),
};
export default config;
