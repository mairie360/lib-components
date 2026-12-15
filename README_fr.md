# `@mairie360/lib-components`

`@mairie360/lib-components` est la bibliothèque de composants React partagée entre les applications Mairie360. Elle fournit des composants d’interface réutilisables, le shell applicatif (navigation, en-tête, barre latérale) et les composants métier partagés par plusieurs fronts ; chaque module fonctionnel vit dans son propre front.

La bibliothèque utilise React 19, TypeScript, Tailwind CSS 4 et DaisyUI. Storybook permet de développer et de documenter les composants de manière isolée.

## Fonctionnement de la bibliothèque

Le code source se trouve dans `src/components`, un dossier par composant (`<Name>/<Name>.tsx`, `index.ts`, `<Name>.test.tsx`, `components/` pour ses sous-composants). Chaque dossier de composant est exposé par `src/index.tsx` et peut être importé depuis la racine du package.

Lors de l’exécution de `npm run build` :

1. `scripts/generate-exports.js` analyse les dossiers de composants de `src/components` et régénère `src/index.tsx`.
2. `tsup` compile le code TypeScript aux formats ESM et CommonJS, génère les déclarations de types et écrit le résultat dans `dist`.
3. PostCSS compile `src/app/globals.css`, qui inclut Tailwind CSS et DaisyUI, vers `dist/styles.css`.
4. Seul le répertoire `dist` est inclus dans le package publié.

Le package est configuré pour le registre GitHub Packages sous le scope `@mairie360`.

## Prérequis

- Node.js 20.x
- npm
- React 19
- React DOM 19

## Installation

Configurez npm pour résoudre le scope `@mairie360` depuis GitHub Packages. Ajoutez cette ligne au fichier `.npmrc` de votre projet ou de votre utilisateur :

```ini
@mairie360:registry=https://npm.pkg.github.com
```

Si une authentification est nécessaire, fournissez également un token GitHub autorisé à lire les packages :

```ini
//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
```

Installez ensuite la bibliothèque :

```bash
npm install @mairie360/lib-components
```

## Utilisation

Importez une seule fois la feuille de styles compilée depuis la racine de l’application qui consomme la bibliothèque :

```tsx
import '@mairie360/lib-components/dist/styles.css';
```

Voir `docs/fr/feuille-de-style-publiee.md` pour les règles de la feuille publiée (pas de règle par balise, tests de style calculé, chargement depuis un artefact).


Les composants peuvent ensuite être importés depuis la racine du package :

```tsx
'use client';

import { useState } from 'react';
import { Alert, Button } from '@mairie360/lib-components';

export function Example() {
  const [showAlert, setShowAlert] = useState(false);

  return (
    <div className="space-y-4">
      <Button
        label="Enregistrer"
        primary
        onClick={() => setShowAlert(true)}
      />

      {showAlert && (
        <Alert
          type="success"
          title="Enregistré"
          message="Vos modifications ont été enregistrées."
          closable
          onClose={() => setShowAlert(false)}
        />
      )}
    </div>
  );
}
```

Les composants interactifs utilisent des hooks React et des API du navigateur. Dans un projet Next.js avec l’App Router, utilisez-les depuis un Client Component, comme dans l’exemple ci-dessus.

`AppShell` place par défaut le copyright dans la sidebar sur ordinateur et dans
le tiroir de navigation sur mobile, sans réduire la hauteur disponible pour le
contenu. `footerProps` fournit toujours les informations produit réelles et les
liens raccordés ; aucune version de livraison n’est inventée. Utilisez
`footerPlacement="content"` uniquement lorsqu’un pied de page horizontal est
voulu. Le composant `Footer` seul reste horizontal par défaut ;
`variant="sidebar"` choisit sa présentation compacte sur fond sombre.
`Sidebar` accepte aussi un nœud React `footer`, hors de sa navigation défilante.
Les écrans d’authentification Login n’utilisent pas `AppShell`.
La prop `accessibility` de `Footer` (`{ status: 'full' | 'partial' | 'none', statement }`)
ajoute la mention obligatoire « Accessibilité : totalement / partiellement / non
conforme », qui mène à la déclaration d’accessibilité de l’instance, juste après
les mentions légales.

## Fondations — MAIR-608

- **Charte** dans `src/styles/municipal-theme.css` : teal principal `#70c1b3` (actions, accent, focus ; texte sombre `--mairie-on-action` dessus), bleu secondaire `#3c4f76` (liens, actions secondaires, info), sombre neutre `#383f51` (texte, libellés de navigation), clair neutre `#c8bfc7` (bordures de champs, via son pas sombre `#8f8290`), chacune déclinée en Light et Dark ; les neutres suivent le site vitrine (fond `#f1f6f5`, séparateurs et bordures de panneaux `#d8dce2`, texte secondaire `#5a6072`, accent `#2d786c`) et les modules ont leurs couleurs d'identité `--mairie-module-*` (pastilles, icônes, graphiques, pas de texte courant) ; les tons fonctionnels succès / avertissement / danger gardent leurs surfaces verte / ambre / rouge. Nouveaux jetons : `--mairie-secondary*`, `--mairie-info-*`, `--mairie-logo-backing`.
- **Palettes clair et sombre** : chaque rôle (fonds, texte, bordures, actions, navigation, états, modules) est défini dans les deux modes à partir des rampes des quatre couleurs du logo ; la référence visuelle est la planche « Palettes — mode clair et mode sombre » de la page Foundations du Figma, et `src/__tests__/ThemeContrast.test.ts` impose 4,5:1 pour chaque couple texte/fond et 3:1 pour les bordures de contrôle et les couleurs de modules, en clair comme en sombre.
- **Navigation lisible** (MAIR-547) : les éléments actifs et survolés écrivent en `--mairie-navigation-active-text`, l'entrée Administration et les compteurs en `--mairie-navigation-admin-text` ; aucune règle de navigation n'utilise `--mairie-on-action` (réservé au texte sur le teal). `src/__tests__/NavigationContrast.test.ts` vérifie 4,5:1 sur chaque fond de navigation et 3:1 pour le liseré actif.
- **Cadre vert d'eau** (MAIR-765, Figma « Proposition C ») : `AppShell` pose un voile vert d'eau translucide (`--mairie-shell-background`, classe `app-shell-veil`, aussi derrière le tiroir mobile) ; le bandeau de navigation (`--mairie-navigation-background`, trait à droite `--mairie-navigation-border`), les barres `Header` et `Footer` (`--mairie-shell-bar-background` / `--mairie-shell-bar-border`) sont des couches vert d'eau translucides posées dessus, libellés ardoise, liseré actif vert d'eau et élément actif en semi-gras. La zone du module garde le fond de page opaque. Les tests de contraste composent chaque jeton translucide sur sa couche (`src/test-utils/themeColours.ts`).
- **Une seule échelle de tailles** `xs | s | m | l | xl` : contrôles 24/32/40/48/56, icônes 12/16/20/24/32, texte 12/14/16/18/20, avatars 20/24/32/40/56, espacements 4/8/16/24/32, rayons 4/6/8/12/16, logo 16/24/32/48/64 px, en propriétés `--mairie-<type>-<taille>`.
- **Jetons côté code** depuis `@mairie360/lib-components/theme` : `tones`, `Tone`, `sizes`, `Size`, `scale`, `charteTokens`, `scaleVar`, `isSize`, `isTone`. Chaque composant normalisé prend `size` et, quand c'est pertinent, `tone` de ces types.
- **`Icon`** (`primitives`) : la seule façon d'afficher une icône lucide, taille typée, couleur courante, décorative sans libellé. **`Logo`** (`shell`) : le logo aux cinq hauteurs de la charte.
- La bibliothèque Figma (page Foundations « Charte & échelle », `Base/Icon`, `Base/Logo`) est la source de ces valeurs ; on change Figma d'abord.

## Boutons et formulaires — MAIR-608 (lot 2)

- **`Button`** (`primitives`) : `variant` solid | outline | ghost | link, `tone` (7 tons), `size` xs–xl, `loading`, `icon` + `iconPosition`, forwardRef. Les props DaisyUI disparaissent.
- **Préréglages par rôle** : `CreateButton`, `SaveButton`, `CancelButton`, `EditButton`, `DeleteButton`, `ConfirmDeleteButton`, `RefreshButton`, `RetryButton`, `CloseButton`, `BackButton`, `SendButton`, `DownloadButton`, `LogoutButton` (`ButtonPresets` par clé). `IconButton` (carré, `preset` close | more | edit | delete | previous | next | search | notifications, nom accessible obligatoire) et `LinkButton` (texte, icône + texte, icône seule, image ; lien ou bouton).
- **Champs** : `TextField` (+ `EmailField`, `PasswordField`, `SearchField`, `PhoneField`, `DateField`, `NumberField`, `NameField`), `TextArea`, `Checkbox`, `RadioGroup`, `Switch`, `Slider`, `FileField`, `SelectField`, `MultiSelect`, `FilterSelect`, `FormSection`, `FormActions` ; même anatomie `Field` (libellé, marqueur obligatoire, aide, erreur en `role=alert`), ref transmise, props natives.
- **Adaptateur react-hook-form** (`@mairie360/lib-components/forms`, pairs optionnels `react-hook-form`, `zod`, `@hookform/resolvers`) : `useZodForm(schema)`, `<Form form onSubmit>`, `<FormField name render={({ error, ...field }) => <EmailField {...field} error={error} />} />`. Entrée séparée pour que les primitives restent chargeables sans ces pairs.

## Texte, affichage, retours et métier partagé — MAIR-608 (lots 3 et 4)

- **`Text`** (`primitives`) : `as`, `size` xs–xl, `weight`, `tone`. Préréglages : `PageTitle` (h1), `SectionTitle` (h2), `PanelTitle` (h3), `ModalTitle`, `Body`, `BodySmall`, `Help`, `ErrorText`, `Caption`, `Label`, `Overline`, `Link`, `Metric`. `Title`, `Paragraph` et `Badge` disparaissent.
- **Affichage** : `Panel` (en-tête + contenu, `state` loading | empty | unavailable via `DataState`), `PageHeader` (h1, sous-titre ou `showDate`, `actions` ; remplace `PageTitleBar`), `StatusPill` (ton × taille × point) avec `StatusBadge status=` (Figma Status/*) et `PriorityPill level=`, `Tag` / `TagList`, `MetricCard`, `ProgressMeter`, `Tabs` (flèches, panneaux optionnels), `SegmentedControl` (groupe radio), `Pagination` (+ `paginationSummary`), `DataTable` (en-tête triable, états via `DataState`), `DateTime` (`short | medium | long | relative | dateOnly`, fuseau de l’instance, « Indisponible » si invalide ; `formatDateTime`, `formatRelative`), `Skeleton` (forme line | block | circle × taille, reflet animé si le mouvement est autorisé, préréglages `Skeleton.TextBlock`, `.Card`, `.TableRow`, `.UserIdentity`), `Icon`, `Avatar` (échelle avatar, `initialsOf`, initiales sur une couleur de module dérivée du nom : `avatarColourOf`), `Spinner` (taille, libellé annoncé optionnel).
- **Retours** : `Alert` (ton × taille, action, fermeture ; les alertes danger sont en `role=alert`) avec `ErrorAlert`, `WarningAlert`, `InfoAlert`, `SuccessAlert`, `UnavailableAlert` ; `DataState` (loading | empty | unavailable | error, taille, `onRetry` / `onCreate`, `titleAs` h2 | h3 | h4 pour le niveau de son titre ; remplace `EmptyState`) ; une bannière `role=status` ou un chargement monté après le chargement de la page est inséré vide puis rempli à la frame suivante (rendu par le serveur ou hydraté avec la page, il garde son texte d’emblée), pour être annoncé par les lecteurs d’écran (RGAA 7.5) ; `Toast` par `tone` avec la barre de décompte, et `useToast()` expose aussi `error`, `success`, `warning`, `info` (erreurs et avertissements persistent, succès et info durent `TOAST_DEFAULT_DURATION` = 5 s ; pile en haut à droite) ; `Modal` (taille xs–xl, focus piégé, Échap et voile ferment, focus rendu à l’ouvreur), `ConfirmModal` sur `Modal` xs avec `CancelButton` / `ConfirmDeleteButton` (`open` ; `isOpen` toujours accepté), `Drawer` (m | l).
- **Métier partagé** : `UserIdentity` (avatar + nom + e-mail, `variant` full | nameOnly | photo), `AvatarStack` (« +n » avec les noms masqués dans son libellé), `SessionExpiredNotice` (`loginHref` ou `onReconnect`), `PendingFeatureNotice` (remplaçant d’une route 501).

## Groupes de composants

Depuis MAIR-607, la bibliothèque ne contient que ce que plusieurs fronts
partagent. Un composant métier entre dans la bibliothèque quand au moins deux
fronts l'utilisent ; d'ici là il vit dans son front (il peut y naître puis
monter ici). Tout ce qui est affichage pur a sa place ici.

- **Primitives** (`@mairie360/lib-components/primitives`) : `Alert`, `Avatar`, `AvatarStack`, `Button`, `ButtonPresets`, `Card`, `Checkbox`, `ConfirmModal`, `DataState`, `DataTable`, `DateTime`, `Drawer`, `DropdownMenu`, `Field`, `FieldPresets`, `FileField`, `FilterSelect`, `FormActions`, `FormSection`, `Icon`, `IconButton`, `LinkButton`, `MetricCard`, `Modal`, `MultiSelect`, `PageHeader`, `Pagination`, `Panel`, `PendingFeatureNotice`, `ProgressMeter`, `RadioGroup`, `SegmentedControl`, `SelectField`, `SessionExpiredNotice`, `SessionList`, `Skeleton`, `Slider`, `Spinner`, `StatusPill`, `Switch`, `Tabs`, `Tag`, `Text`, `TextArea`, `TextField`, `Select`, `Toast`, `ToastProvider`, `ToolTip` (bulle dans une couche fixe de la page, jamais coupée par un panneau qui masque son débordement, placée sous un déclencheur en haut de la fenêtre), `UserIdentity`, plus les préréglages de boutons, de champs et de `Text` / `Alert` / `StatusPill`.
- **Shell** (`@mairie360/lib-components/shell`) : `AppShell`, `AccessibleShell`, `CurrentDate`, `DesktopNavigation`, `Footer`, `Header`, `Logo`, `NotificationCenter`, `Sidebar` (`AccessibleShell` : le shell tel que les fronts le consomment), plus les utilitaires du cookie `sidebar-preference` (MAIR-578).
- **Métier partagé** (`@mairie360/lib-components/primitives`) : `SessionList` (MAIR-607), la seule façon pour Administrator et Settings d'afficher les sessions d'un utilisateur : appareil, adresse IP, création, expiration ou révocation, badge d'état calculé par `sessionState`, action de déconnexion optionnelle (jamais sur la session courante), états chargement / vide / indisponible avec action Actualiser. `nextSessionExpiryDelay` fournit le minuteur unique qui fait passer les sessions actives en expirées.

Retirés par MAIR-607 (chacun ne servait qu'à un seul front, qui le possède
désormais) : les entrées `settings`, `dashboard`, `projects`, `messages`,
`calendar`, `admin` et `elearning`, `InputManager`, `ProgressBar`, `FileCard`,
`MiniCard`, `Item`, `ItemContainer`, `SortableItem`, `UserProfile` et
`UserProfilePage`. La bibliothèque Figma reflète cet inventaire page par page.

## Bibliothèque Figma

Le pendant design de ce paquet est la bibliothèque d’équipe Figma **[Mairie360 – lib-components](https://www.figma.com/design/T7vetUfuzPEXk5TxjHRiO2)** (équipe Figma Mairie360). Elle reflète ce paquet : un composant Figma par export de composant React de `src/index.tsx` (même nom, variantes pour les props React), les tokens `--mairie-*` de `src/styles/municipal-theme.css` en variables avec modes Light/Dark, les styles de texte et d’ombre, et les icônes lucide utilisées par les composants. Pages : Foundations, Index (inventaire complet), puis une page par groupe (Primitives, Feedback, Forms & Data, Navigation & Shell, Sessions). Les pages fonctionnelles retirées par MAIR-607 (Calendar, Dashboard, Messaging, E-learning, Projects, Settings, Administration) vivent désormais dans la maquette Figma de chaque front.

La bibliothèque Figma est la source de vérité : un changement visuel ou de comportement est conçu et validé dans Figma **avant** d’écrire le code, et la pull request implémente ensuite le composant Figma. Toute maquette de front doit instancier ces composants au lieu de les redessiner.

## Développement local

Installez les versions exactes des dépendances définies dans le lockfile :

```bash
npm ci
```

Démarrez Storybook sur [http://localhost:6006](http://localhost:6006) :

```bash
npm run storybook
```

Storybook charge globalement la feuille de styles de la bibliothèque et détecte les stories correspondant à `src/**/*.stories.*` et `src/**/*.mdx`.

## Ajouter un composant

1. Ajoutez `src/components/ComponentName/ComponentName.tsx` avec son `index.ts` et son `ComponentName.test.tsx`.
2. Exportez un composant nommé comme le fichier : `ComponentName`.
3. Ajoutez une story Storybook dans `src/stories`.
4. Ses tests vivent à côté de lui (`ComponentName.test.tsx`) ; `src/__tests__` garde les suites transverses.
5. Posez `{...componentMarker('ComponentName', props)}` sur son élément racine et ajoutez une fixture dans `src/__tests__/ComponentMarkers.test.tsx` (marqueur de couverture RGAA, MAIR-318, voir `docs/fr/marqueurs-composants-rgaa.md`).
6. Exécutez les tests et le build avant de proposer la modification.

Ne maintenez pas manuellement `src/index.tsx` pour les composants de premier niveau. Le script `prebuild` le régénère et écrase les modifications manuelles. Les fichiers placés dans les sous-répertoires de composants ne sont pas ajoutés automatiquement au point d’entrée du package.

## Commandes de validation

| Commande | Utilité |
| --- | --- |
| `npm test` | Exécute les tests Jest et génère le rapport de couverture. |
| `npm run build` | Génère les exports, compile la bibliothèque, produit les déclarations de types et construit le CSS. |
| `npm run build-storybook` | Produit une version statique de Storybook. |
| `npm run lighthouse` | Construit Storybook et exécute les contrôles d’accessibilité Lighthouse configurés. |
| `npm run chromatic` | Publie Storybook sur Chromatic pour la revue visuelle. Nécessite `CHROMATIC_PROJECT_TOKEN`. |

## Structure du projet

```text
src/
├── app/globals.css       # Point d’entrée des styles Tailwind et DaisyUI
├── assets/               # Ressources intégrées à la bibliothèque
├── components/           # Composants et utilitaires propres aux modules
├── stories/              # Stories et documentation Storybook
├── __tests__/            # Suites Jest transverses (les tests de composants sont à côté de chaque composant)
└── index.tsx             # Point d’entrée public du package, généré automatiquement
scripts/
└── generate-exports.js   # Génère les exports publics des composants
tsup.config.ts            # Configuration de la compilation JavaScript et des types
```

## CI et publication

GitHub Actions exécute le workflow partagé des bibliothèques frontend Mairie360 lors des pushs, des pull requests et des lancements manuels. Les métadonnées du package publient `dist` sur GitHub Packages sous le nom `@mairie360/lib-components`.

### Version (MAIR-861)

La version publiée est **calculée par la CI**, pas lue dans `package.json` : à chaque push sur `main`, le job `package` de `mairie360/CICD` (`front-libs-cicd.yml`) lance semantic-release sur les commits conventionnels (`fix` → correctif, `feat` → mineure, `BREAKING CHANGE` → majeure), crée le tag `vX.Y.Z`, réécrit la version avec `npm version --no-git-tag-version` puis publie. Cette réécriture n'est jamais commitée : la `version` de `package.json` sur `main` est seulement indicative, alignée sur la dernière version publiée quand une version est documentée dans [`CHANGELOG.md`](./CHANGELOG.md). Pour savoir ce qu'un front reçoit, lisez les tags ou le changelog, jamais `package.json`.

## Vérification complète des types — 8 octobre 2026

`npm run typecheck` contrôle les composants, tests et exemples Storybook sans exclusion. Le workflow qualité existant appelle ce script. Les types HTML reflètent la transmission déjà présente dans Paragraph/Title ; les exemples utilisent le renderer installé et des valeurs d’entrée valides. Huit diagnostics hérités ont été reproduits avant correction ; la vérification complète passe désormais. Aucun changement du rendu typographique, de l’agencement, des API/BFF ou de la configuration RGAA.


Accessibilité du cadre commun

AppShell propose « Aller au contenu » comme premier arrêt clavier et place le focus sur main. Footer en variante sidebar conserve son emplacement visuel sans créer de landmark contentinfo imbriqué ; la variante horizontale conserve son rôle de pied de page. Ces corrections ciblées ne constituent pas un audit RGAA complet.


Thème commun MAIR-547 et [recette/limites de livraison](docs/qa/design-qa.md).

[Entrées UI par module : candidat, compatibilité et protocole de mesure](docs/fr/module-packaging.md).
