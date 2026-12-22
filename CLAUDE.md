# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

`@mairie360/lib-components` is the shared React 19 + TypeScript component library for Mairie360 front-ends, styled with Tailwind CSS 4 and DaisyUI 5, developed in Storybook, and published to GitHub Packages (`publishConfig.registry`). Only `dist/` is shipped. See `README_en.md` / `README_fr.md` for consumer-facing docs.

## Figma library

The Figma counterpart of this library is **Mairie360 – lib-components**: https://www.figma.com/design/T7vetUfuzPEXk5TxjHRiO2 (Mairie360 Figma team). One Figma component per **component** export of `src/index.tsx` (same name); non-visual exports such as `mairie360LogoSrc`, `defaultSidebarItems`, `useToast` or the sidebar-preference helpers have no Figma counterpart, and internal helpers are grouped under their module name (e.g. `Calendar/EventPill`), variables `Color/mairie-*` (Light/Dark) mirroring `src/styles/municipal-theme.css`, text/effect styles, and the lucide icons as `Icon/*`. Pages: Cover, Foundations, Index, then one page per component group. Rules: Figma is the source of truth — design and agree the change on the Figma component first, then write the code that matches it (never the other way round); front mock-ups instantiate this library (publish it from Figma, Assets → Publish, after changes) and never redraw shared components.

## Commands

```bash
npm ci                                   # install from lockfile (Node 24 like the CI; tsup 9 needs >= 22.18)
npm run storybook                        # dev environment, http://localhost:6006
npm test                                 # Jest + coverage (the real unit test runner)
npx jest src/__tests__/Button.test.tsx   # single test file
npx jest -t "sorts by size"              # single test by name
npm run lint                             # ESLint (next/core-web-vitals + next/typescript)
npx tsc --noEmit                         # type-check (no npm script for it)
npm run build                            # prebuild (regenerate src/index.tsx) → tsup → dist/styles.css
npm run build-storybook                  # static Storybook in storybook-static/
npm run lighthouse                       # build Storybook + Lighthouse; fails if any story's a11y score < 0.76
```

CI runs the shared reusable workflow `mairie360/CICD/.github/workflows/front-libs-cicd.yml` (see `.github/workflows/cicd.yaml`); its steps are not defined in this repo. Its RGAA job gates at `rgaa_min_rate: 100` on the complete rate (every applicable criterion, decided by the checks or by an explained AI verdict) and, with `rgaa_require_components: true`, fails when an exported component is shown by no state of `rgaa.yaml` (MAIR-1374: a new export needs a story and a state; `components.without_element` lists those that render no element of their own). The CICD pins point at the MAIR-1374 branch commit until its release (`# v6.6.0`): re-pin on the release tag before merging. It runs on pull requests, manual dispatch and pushes to `main` only; the workflow token is read-only by default and only the `CICD` job gets `contents`/`packages`/`pages`/`id-token: write`, the cap the reusable `package` and `storybook` jobs need (MAIR-436, pinned by `src/__tests__/WorkflowPermissions.test.ts`).

## Component tree convention

Every component under `src/components/` is a **folder named after it**, and the folder tree
mirrors the composition tree:

```
Name/
  index.ts          # exports the component (and the helpers it owns)
  Name.tsx          # imports ONLY its direct sub-components, through their index.ts
  Name.test.tsx     # its tests, co-located (Jest + jsdom)
  components/       # one such folder per direct sub-component, recursively
```

- A component needs nothing but the `index.ts` of its direct sub-components: `Name.tsx` imports
  `./components/Sub`, never `./components/Sub/Sub` nor a sub-sub-component. Leaves are folders
  too (without `components/`).
- Helpers a component owns (models, hooks, `*.ts`) sit beside it and are exported by its
  `index.ts`; a helper shared by two siblings sits in their closest common ancestor.
- A big component is acceptable only for a technical reason stated in a comment; otherwise
  split it so that each visible part is a component and what composes it a sub-component.
- Cross-component suites (runtime, entry points, server, CSS) stay in `src/__tests__/`;
  per-component tests are the co-located `Name.test.tsx`. `src/__tests__/component-tree-convention.test.ts` enforces the folder, the index,
  the co-located test and the index-only imports.

## Front tickets and the Figma mockup

A front or lib ticket (Jira + GitHub issue + PR) **must link the Figma frame that serves as
the example** of what is being built or changed. Without that link the ticket cannot be worked
on, unless the change does not affect the display (tooling, tests, proxy, contracts…). Update
and agree the mockup first, then code it: the sync direction is Figma → code.

## Architecture

### Public API is generated
`src/index.tsx` and `src/entries/*.ts` are **generated** by `scripts/generate-exports.js` on `prebuild` and overwritten on every build. For each component folder `src/components/<Name>/<Name>.tsx`, it emits `export { <Name> } from './components/<Name>'` (the folder's `index.ts`), plus `mairie360LogoSrc`. Consequences:
- A component folder must export a named symbol identical to its folder name, or the build breaks.
- Loose helper files beside the folders (`src/components/shared-classes.ts`) and sub-components (`<Name>/components/*`) are **not** exported. Neither are prop interfaces or types — only the component names (plus the explicit `rootExtraExports` of `scripts/ui-entrypoints.mjs`); the `uiEntryPoints` extras reach a component's helpers through its folder (`'../components/SessionList'` also serves `session-dates.ts` through the index).
- Don't hand-edit `src/index.tsx` or `src/entries/`; if you add a component, run `npm run build` (or the script) so the committed files stay in sync.

### Charte, tones and sizes (MAIR-608)
`src/styles/municipal-theme.css` carries the charte (`#70c1b3` primary with dark `--mairie-on-action`, `#3c4f76` secondary, `#383f51` text/navigation, `#c8bfc7` control borders via `#8f8290`; neutrals `#f1f6f5` / `#d8dce2` / `#5a6072`, accent `#2d786c` and the `--mairie-module-*` identity colours follow the showcase website) in Light and Dark, plus the single size scale as `--mairie-<kind>-<size>` tokens (`control`, `icon`, `avatar`, `text`, `space`, `radius`, `logo` × `xs|s|m|l|xl`). `src/kit/theme.ts` exports the matching `tones` / `Tone`, `sizes` / `Size`, `scale`, `charteTokens`, `scaleVar`; `tests/kit/theme.test.mjs` checks the stylesheet declares every scale token. Both palettes (Light in `:root`, Dark in `html[data-theme="dark"]`) derive from the logo colours and are drawn on the Figma Foundations board « Palettes — mode clair et mode sombre »; every component page of the Figma library shows each component in Light and in Dark (« Mode clair — fond » / « Mode sombre — instances »), and `src/__tests__/ThemeContrast.test.ts` checks every text/background pair (4.5:1) and control border or module colour (3:1) in both modes — a new colour token needs a Light and a Dark value that pass it. Navigation labels use `--mairie-navigation-text` / `--mairie-navigation-active-text` (active, hover) / `--mairie-navigation-admin-text` (Administration, counters), never `--mairie-on-action`; `src/__tests__/NavigationContrast.test.ts` pins it. The shell frame is white since lib 2.3 (MAIR-1091: `--mairie-shell-*`, `--mairie-shell-border`, `--mairie-navigation-*` opaque, active item with the `--mairie-navigation-active-indicator` bar, `navigation-admin-*` aliased to the other destinations); `src/test-utils/themeColours.ts` resolves `var()` aliases and still composites a translucent token over its layer (veil on page, band and bars on veil, items on band) if one comes back. Motion goes through `--mairie-motion-*` / `--mairie-ease-*` (0 ms under `prefers-reduced-motion`), never hard-coded durations. New colour tokens must be added to `approvedThemeProperties` in `scripts/check-ui-colors.mjs` (the colour guard forbids literals elsewhere). `Icon` and `Logo` are the first components on the scale; every normalised component takes `size?: Size` (and `tone?: Tone` when relevant) and binds the `--mairie-*` tokens rather than hard-coded pixels or colours.

### Buttons, fields and the forms entry (MAIR-608)
`Button` (variant × tone × size × state) is the base; the role presets in `src/components/ButtonPresets.tsx` (`CreateButton`…`LogoutButton`), `IconButton` (presets) and `LinkButton` build on `buttonAppearance` / `buttonSizing`. Fields share `Field` (`src/components/Field.tsx`: label, hint, error, `aria-describedby`) and `controlClass` / `controlStyle`; `TextField` presets live in `FieldPresets.tsx`. A preset ignores `undefined` overrides so `label={maybe}` keeps its default. `src/forms/` is the react-hook-form + zod adapter, built as the separate `forms` entry (tsup + `package.json` exports) with the peers externalised and optional, so `primitives` never imports them. New colour tokens go through `approvedThemeProperties` in `scripts/check-ui-colors.mjs`; never write hex values in components.

### Text, display, feedback and overlays (MAIR-608 lots 3–4)
Every visible string goes through `Text` or a preset of `src/components/Text.tsx` (never a bare `<p className="text-sm">`); the same preset convention (`undefined` overrides keep the default) applies to `Alert` presets and `StatusBadge` / `PriorityPill` (`statuses` / `priorities` maps in `StatusPill.tsx` are the single colour per business status). Empty, loading, unavailable and error areas use `DataState`; `Panel` and `DataTable` embed it. `Modal` and `Drawer` share `useDialogFocus` (`Modal.tsx`: focus trap, Escape, scroll lock, focus restored to the opener); `ConfirmModal` is `Modal` size xs with the button presets. A dialog's title bar is a `div` (`data-dialog-header`), never a `<header>`: inside a dialog it would be a second `banner` landmark (RGAA 9.2, `src/__tests__/DialogLandmarks.test.tsx`). `PageHero.Stat` is named by its visible text (no default `aria-label`: « libellé : valeur » broke RGAA 11.9), label in `--mairie-text-s`; the PageHero subtitle stays on-hero (RGAA 3.2, `src/__tests__/PageHeroSubtitleCss.test.ts`; the page-level `main h1 + p` rule that caught it is gone with the tag layer, MAIR-1387). `DropdownMenu` follows the WAI-ARIA menu button pattern (MAIR-1506): `menu` / `menuitem*` roles by default (also on an `asChild` link or button, so tests query `menuitem`, not `link` or `button`), focus on the first entry when it opens, arrows, Home and End, and the focus back on the trigger after Escape, Tab or a choice; a role, tab index or key handler of the caller comes first (`preventDefault` turns the built-in key off). Toasts: `ToastProvider` keeps its focus and timing rules; `useToast()` adds `error/success/warning/info` shortcuts, timed toasts show the countdown bar (`progress` + `progressDuration` props of `Toast`, frozen while paused). The shimmer and countdown live in `municipal-theme.css` under `prefers-reduced-motion: no-preference`. Removed in this ticket: `Badge`, `Title`, `Paragraph`, `EmptyState`, `PageTitleBar` (fronts migrate on the major release).

### Shared-only inventory (MAIR-607)
`src/components/` holds one folder per component (see the convention above) and **only components shared by several fronts**: primitives (`Button`, `Alert`, `Select`, …), the shell (`AppShell`, `AccessibleShell`, `Header`, `Sidebar`, `DesktopNavigation`, `Footer`, `NotificationCenter`, `PageTitleBar`, `CurrentDate`) and shared business components (`SessionList`, used by Administrator and Settings). The rule: pure display goes to the lib; a business component enters the lib when at least two fronts use it, and may be born in a front first. The former feature modules (`Administration*`, `Calendar*`, `Dashboard*`, `Elearning*`, `Email*`, `Files*`, `Messaging*`, `Project*`, `Settings*`) were removed in MAIR-607 and now live in the front that uses them. `src/components/shared-classes.ts` holds helpers (`joinClasses`). Compound components (`Select`, `DropdownMenu`) keep their parts in one file because they share a context; `ToastProvider` and `SessionList` carry their internal parts in `components/` (`TimedToast`, `SessionDate`). Public entries are `primitives` and `shell` (plus the kit entries `react`, `shared`, `theme`, `next`, `guard`, `browser`); `scripts/ui-entrypoints.mjs` is the single source of that membership and `scripts/check-ui-package.mjs` probes the packed package against it.

The Figma library (see above) mirrors this inventory: one `Base/*` set per component plus named presets; a component added here must exist in Figma first.

### One source of style, no tag rule (MAIR-1387, epic MAIR-1386)
A rendering gap on a component is fixed **here**, never by an override in a front or in an artifact (`docs/en/published-stylesheet.md`, `docs/fr/feuille-de-style-publiee.md`). `src/styles/municipal-theme.css` styles the document (`html`, `body`) and the components through their class or data attribute: no rule styles an element by its tag alone (`main h1`, `header > div > button svg`, `input` are refused; a tag anchored by a class or attribute, `.app-desktop-navigation nav button`, is fine). `scripts/stylesheet-guard.cjs` is the rule; `src/__tests__/StylesheetGuard.test.ts` runs it on the theme and on the built sheet, `postbuild` on `dist/styles.css` (Tailwind's reset and daisyUI layers excepted). No rule sets `font-size` on `html`: the root stays at the browser's 16 px. `src/__tests__/ComputedStyle.test.tsx` checks the computed size, weight, radius, height and colours of 13 components through `src/test-utils/computedStyle.ts` (the cascade of the compiled sheet: layers, specificity, inline styles, `var()`, `calc()`); the expected values are in `src/test-utils/computed-style-cases.cjs`, which `scripts/check-standalone-stylesheet.mjs` also checks in Chromium against `dist/styles.css` alone (`CHROMIUM_PATH` for a local Chromium). The shell's former tag rules now live on `.app-sidebar`, `.app-shell-main-area` and the Header's own classes.

### RGAA coverage marker (MAIR-318)
Every exported component puts `data-m360-component="<ExportedName>"` on its root DOM element through `componentMarker(name, props)` of `src/components/component-marker.ts` (spread after `{...props}`; a component that spreads its props on an inner control uses `withoutMarker(props)` there; an `asChild` root takes `asChildMarker(name, props, child.props)`). The value lists the rendering components outermost first (`SaveButton Button`, `ConfirmModal Modal`), so the RGAA engine of `mairie360/CICD` matches `[data-m360-component~="Name"]` and reports the lib components a front imports that no captured state shows. `src/__tests__/ComponentMarkers.test.tsx` renders every export of the root, `primitives` and `shell` entries and fails on a missing marker or a new export without a fixture. Docs: `docs/en/rgaa-component-markers.md`, `docs/fr/marqueurs-composants-rgaa.md`.

### Language and a11y
User-facing strings, demo data and story names are in **French**, and Jest tests query by that French text and by ARIA roles/labels (`getByRole`, `getByLabelText`, `aria-pressed`, `data-testid`). Changing a label usually means updating tests. Accessibility is enforced via the Lighthouse check on Storybook docs pages.

### Client-only components
Components that use hooks start with `'use client'` (the tsup banner also marks every bundle as a client module); consumers (Next.js App Router) render them from Client Components. Server-safe helpers live in the kit entries (`shared`, `theme`), never in component files.

### Styling and build
- No `style` prop in shipped code (`src/components`, `src/kit`): the fronts' CSP has `style-src-attr 'none'`, so a server-rendered `style` attribute is blocked. Use literal Tailwind classes (size maps in `src/components/scale-classes.ts`, `percentWidthClass`) and, for a computed value, `useCssProperties` / `useChildrenCssProperties` (`src/components/use-css-properties.ts`, CSSOM writes after mount, also exported to the fronts by the `react` kit entry); only the consumer's `style={style}` may pass through. `src/__tests__/NoInlineStyles.test.ts` enforces it; stories may still use `style`.
- `src/app/globals.css` is the single stylesheet entry (Tailwind + DaisyUI, with DaisyUI's `select` component excluded for Next.js 15.3/Turbopack CSS parsing). It is compiled to `dist/styles.css` and imported by Storybook's `preview.ts`. Components mostly use Tailwind utility classes with arbitrary hex values.
- `src/app/layout.tsx` and `next.config.ts` are Next.js scaffolding; `npm run dev` is not the development workflow — use Storybook.
- `tsup` bundles `src/index.tsx` to ESM + CJS with `.d.ts`; PNGs are inlined as data URLs; React/React DOM are peer deps and external. Keep framework packages (next, storybook, etc.) in `devDependencies`, not runtime `dependencies`.

### Tests and stories
- Jest (`jest.config.cjs`, `ts-jest`, jsdom, `tsconfig.jest.json`) runs the co-located `src/components/<Name>/<Name>.test.tsx` and the cross-component suites of `src/__tests__/`; CSS maps to `identity-obj-proxy`, images to `src/__mocks__/fileMock.ts`; `@/` aliases `src/`.
- Stories live in `src/stories/`, titled `Components/<Feature>/<Name>` with `tags: ['autodocs']`, and use `fn()` from `storybook/test` for callback args. Module stories typically render inside `Sidebar` + `Header` + `Footer` for a full-page layout. `scripts/generate-lhci-urls.js` derives Lighthouse URLs from each story's `title`, so every story file needs a literal `title:`.
- `vitest.config.ts` is only the Storybook Vitest addon (browser tests of stories via Playwright), separate from `npm test`.

## Pull request reviewers

Every PR requests a review from the whole team, minus its author: `CarolinHugo`, `LAURETbenjamin`, `MathTek` and `Quentintnrl` (`gh pr create … --reviewer CarolinHugo,LAURETbenjamin,MathTek`). `.github/CODEOWNERS` makes GitHub request them automatically as well.
