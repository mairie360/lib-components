# Feuille de style publiée (MAIR-1386, MAIR-1387)

Une seule source pour le style de chaque composant : la feuille que publie cette lib. Les fronts
l'importent, les artefacts d'écran la chargent, et personne ne redéfinit un composant ailleurs.

## La règle

- **Un écart de rendu sur un composant se corrige ici**, dans le composant ou dans
  `src/styles/municipal-theme.css`, jamais par une surcharge dans la feuille d'un front ou dans un artefact.
  Un front ne fait que la mise en page de ses écrans.
- **Pas de règle par balise.** La feuille style le document (`html`, `body`) et les composants de la lib par
  leur classe ou leur attribut de données. Un sélecteur ne nomme une balise que si une classe ou un attribut
  l'ancre à un composant (`.app-desktop-navigation nav button`) ; `main h1`, `header > div > button svg` ou un
  `input` nu sont refusés. `scripts/stylesheet-guard.cjs` tranche, `src/__tests__/StylesheetGuard.test.ts`
  l'applique au thème et à la feuille construite, et `npm run build` le relance sur `dist/styles.css`. Le
  reset de Tailwind et daisyUI (couches du framework) sont laissés de côté.
- **La taille de base est celle du navigateur, 16 px.** Aucune règle ne pose `font-size` sur `html` ; un
  front peut le faire, la lib jamais.
- **Les valeurs sont testées.** `src/__tests__/ComputedStyle.test.tsx` lit, à travers la cascade de la
  feuille compilée, taille, graisse, rayon, hauteur et couleurs de `Avatar`, `StatusPill`, `Tag`, `Button`,
  `LinkButton`, `Field`, `Card`, `Panel`, `SegmentedControl`, `Tabs`, `DataTable`, `PageHero` et
  `PageHeroStat`. Les valeurs attendues sont dans `src/test-utils/computed-style-cases.cjs` : changer
  l'apparence d'un composant, c'est changer ce fichier dans la même PR.
- **La feuille fonctionne seule.** `node scripts/check-standalone-stylesheet.mjs` (après une construction,
  Playwright + Chromium) rend les mêmes cas depuis `dist/` dans une page statique dont la seule feuille est
  `dist/styles.css`, et relit les mêmes valeurs avec `getComputedStyle`.

## La charger

- **Front** : `import '@mairie360/lib-components/dist/styles.css'` une fois, dans le layout racine, et
  `class="mairie-ui"` sur `<body>`.
- **Artefact** : chaque release de la lib joint la feuille construite à sa release GitHub sous le nom
  `styles.css` (mairie360/CICD `front-libs-cicd.yml`, job `package`). Un artefact charge ce fichier, à une
  version épinglée, par une balise `<link rel="stylesheet">` si son hébergement accepte une feuille externe,
  sinon il le recopie **tel quel** dans un élément `<style>`, sans retouche, et affiche la version chargée.
  Monter cette version à chaque release de la lib est le seul geste manuel qui reste.

## Ce sur quoi un artefact peut compter

Points d'accroche stables d'une version mineure à l'autre (les changer est une rupture de la lib) :

| Accroche | Valeurs |
| --- | --- |
| `body.mairie-ui` | portée de la feuille |
| `html[data-theme]` | `light`, `dark` |
| `html[data-density]` | `compact`, `comfortable` |
| propriétés `--mairie-*` | jetons de couleur, de taille, de mouvement (`src/styles/municipal-theme.css`) |
| `data-m360-component~="<Nom>"` | le composant exporté qui rend l'élément, le plus externe d'abord (`SaveButton Button`) |
| `data-size` | `xs`, `s`, `m`, `l`, `xl` (échelle de `src/kit/theme.ts`) |
| `data-tone` | `primary`, `secondary`, `neutral`, `success`, `warning`, `danger`, `info`… |
| `data-variant`, `data-state`, `data-shape`, `data-preset` | la variante des composants qui le déclarent |

Les classes du cadre (`app-shell-*`, `app-desktop-navigation`, `app-sidebar`, `app-focus-*`) et de quelques
composants (`mairie-skeleton`, `mairie-data-table`, `mairie-field`…) font partie du balisage que la feuille
style : un artefact qui veut le rendu de la lib écrit le balisage du composant, classes et attributs compris,
au lieu de son propre CSS. Un changement de composant proposé par un artefact reste une surcharge visible et
datée, listée dans l'artefact, qui devient un ticket `lib-components` et disparaît à la release suivante.

## Vérifié en CI

Le job `design_match` de mairie360/CICD (MAIR-1390) monte la lib construite par une PR dans le front unique et
compare ses frames à l'artefact du front (informatif tant que MAIR-1376 n'est pas terminé).
