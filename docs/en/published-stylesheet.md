# Published stylesheet (MAIR-1386, MAIR-1387)

One source for the style of every component: the stylesheet this lib publishes. The fronts import it, the
screen artifacts load it, and nobody restyles a component anywhere else.

## The rule

- **A rendering gap on a component is fixed here**, in the component or in `src/styles/municipal-theme.css`,
  never by an override in a front's stylesheet or in an artifact. A front only lays out its screens.
- **No tag rule.** The sheet styles the document (`html`, `body`) and the lib's components through their own
  class or data attribute. A selector may name a tag only when a class or an attribute anchors it to a
  component (`.app-desktop-navigation nav button`); `main h1`, `header > div > button svg` or a bare `input`
  are refused. `scripts/stylesheet-guard.cjs` decides, `src/__tests__/StylesheetGuard.test.ts` runs it on the
  theme and on the built sheet, and `npm run build` runs it again on `dist/styles.css`. Tailwind's reset and
  daisyUI (framework layers) are left out.
- **The root text size is the browser's 16 px.** No rule sets `font-size` on `html`; a front may, the lib
  never does.
- **Values are tested.** `src/__tests__/ComputedStyle.test.tsx` reads, through the cascade of the compiled
  sheet, the size, weight, radius, height and colours of `Avatar`, `StatusPill`, `Tag`, `Button`,
  `LinkButton`, `Field`, `Card`, `Panel`, `SegmentedControl`, `Tabs`, `DataTable`, `PageHero` and
  `PageHeroStat`. Their expected values live in `src/test-utils/computed-style-cases.cjs`: changing
  a component's look means changing that file in the same pull request.
- **The sheet works alone.** `node scripts/check-standalone-stylesheet.mjs` (after a build, Playwright +
  Chromium) renders the same cases from `dist/` in a static page whose only stylesheet is
  `dist/styles.css`, and reads the same values with `getComputedStyle`.

## Loading it

- **Front**: `import '@mairie360/lib-components/dist/styles.css'` once, in the root layout, and
  `class="mairie-ui"` on `<body>`.
- **Artifact**: each release of the lib attaches the built sheet to its GitHub release as `styles.css`
  (mairie360/CICD `front-libs-cicd.yml`, `package` job). An artifact loads that file of a pinned version
  with one `<link rel="stylesheet">` when its hosting allows an external stylesheet, otherwise it embeds the
  file **as is** in a `<style>` element, without editing it, and shows the version it loaded. Raising that
  version at each lib release is the only manual step left.

## What an artifact may rely on

Stable hooks, kept from one minor version to the next (a change is a breaking change of the lib):

| Hook | Values |
| --- | --- |
| `body.mairie-ui` | scope of the sheet |
| `html[data-theme]` | `light`, `dark` |
| `html[data-density]` | `compact`, `comfortable` |
| `--mairie-*` custom properties | colour, size, motion tokens (`src/styles/municipal-theme.css`) |
| `data-m360-component~="<Name>"` | the exported component that renders the element, outermost first (`SaveButton Button`) |
| `data-size` | `xs`, `s`, `m`, `l`, `xl` (scale of `src/kit/theme.ts`) |
| `data-tone` | `primary`, `secondary`, `neutral`, `success`, `warning`, `danger`, `info`… |
| `data-variant`, `data-state`, `data-shape`, `data-preset` | the variant of the components that declare it |

The component classes of the shell (`app-shell-*`, `app-desktop-navigation`, `app-sidebar`, `app-focus-*`)
and of a few components (`mairie-skeleton`, `mairie-data-table`, `mairie-field`…) are part of the markup
the sheet styles: an artifact that wants the lib's look writes the component's markup, those classes and
attributes included, rather than its own CSS. A component change an artifact proposes stays a visible,
dated override listed in the artifact, becomes a `lib-components` ticket and disappears at the next release.

## Checked in CI

The `design_match` job of mairie360/CICD (MAIR-1390) mounts the lib built by a pull request in the single
front and compares its frames with the front's artifact (informative until MAIR-1376 is done).
