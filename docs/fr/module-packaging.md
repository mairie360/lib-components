# Entrées UI par module — candidat MAIR526

Le code source propose des imports additionnels par module, tout en conservant les imports historiques à la racine et `@mairie360/lib-components/next`. Cette proposition n’est pas publiée. L’adoption dans les applications attend les contrôles du paquet et la résolution du blocage d’audit MAIR439 ; les huit applications gardent leur dépendance actuelle.

```tsx
'use client';
import { SettingsModule } from '@mairie360/lib-components/settings';
import { Skeleton, ToastProvider, useToast } from '@mairie360/lib-components/primitives';
import type { SettingsModuleProps } from '@mairie360/lib-components/settings';
import type { ToastOptions } from '@mairie360/lib-components/primitives';
```

| Entrée | Contenu |
| --- | --- |
| `primitives` | Boutons, champs, sélections, retours de chargement et notifications |
| `settings` | Paramètres et panneaux de profil |
| `dashboard` | Tableau de bord et cartes |
| `projects` | Projets, statuts et tableaux Kanban |
| `messages` | Messagerie et courriels |
| `calendar` | Calendrier et événements |
| `admin` | Administration et panneaux associés |
| `elearning` | Catalogue et détails des formations |
| `shell` | Structure de page et navigation |
| `next` | Opérations de session côté serveur uniquement : proxy borné vers le BFF, renouvellement et déconnexion pilotés par Login, handlers `refresh` / `resume` des fronts pairs, cookies, URL de l’amont lue dans l’environnement (`configuredServiceUrl`) et en-têtes d’adresse client de l’ingress (`trustedClientIpHeaders`, MAIR-1246) |
| `next-config` | Le `next.config.ts` commun des fronts : `createFrontNextConfig({ transpilePackages })`, `frontSecurityHeaders` (aucun import, MAIR-1246) |
| `guard` | Garde des pages et CSP pour `middleware.ts` (les routes de données répondent 401 en JSON, les pages reprennent localement) ; `createPublicPageGuard` pour un front public (MAIR-1246) ; pose `Reporting-Endpoints` pour le `report-to` de la politique (`/api/csp-report` par défaut, `cspReportPath`) |
| `browser` | `sessionFetch` de même origine : un seul renouvellement partagé et une seule nouvelle tentative après un 401 |
| `shared` | URLs des fronts validées, CSP (`style-src-attr 'none'` : aucun attribut style en ligne ; violations remontées à `/api/csp-report`, `buildReportingEndpoints`), rôle d’affichage lu dans le JWT, dates civiles de l’instance (sans React ni Next) |
| `react` | Fournisseurs client : rôle d’affichage, fuseau de l’instance, `useModalFocusScope` |
| `theme` | Cookie et synchronisation des préférences d’apparence (sans React ni Next) |

## Kit commun des fronts (MAIR-126)

`guard`, `browser`, `shared`, `react`, `theme` et l’entrée `next` viennent de l’ancien paquet `@mairie360/front-kit` (Front_End_Template#15), désormais publié ici. Un front les importe via `@mairie360/lib-components/<entrée>` au lieu de `@mairie360/front-kit/<entrée>`, avec les mêmes exports. Chacun est un bundle indépendant (sans chunk partagé) qui n’importe jamais la racine UI : un front n’embarque que les modules qu’il importe. `scripts/check-server-entry.mjs` (lancé après chaque build) vérifie sur `dist` que `shared`, `browser`, `theme` et `next-config` n’importent rien, `guard` seulement `next/server.js`, `react` seulement `react`, et qu’aucun n’atteint une entrée UI. Leurs tests (`tests/kit/*.test.mjs`) tournent sur les entrées construites via `npm run test:kit`, inclus dans `npm test`, avec un seuil de 60 % (lignes, fonctions, branches) par entrée ; les fournisseurs React sont mesurés par les fronts qui les utilisent.

Les entrées UI portent une frontière `use client`. L’entrée `next` conserve ses fichiers `dist/next.js`, `dist/next.cjs` et ses déclarations, sans frontière client. Les formats ESM et CommonJS disposent chacun de déclarations adaptées. Des imports racine et par module dans un même format doivent partager le même contexte `ToastProvider` ; mélanger deux formats dans une même application n’est pas un contrat d’identité partagé.

Les styles restent explicites dans le layout de l’application :

```tsx
import '@mairie360/lib-components/dist/styles.css';
// Alias additionnel équivalent : @mairie360/lib-components/styles.css
```

La déclaration `sideEffects: ["**/*.css"]` permet l’élimination du JavaScript inutilisé en conservant un import CSS explicite. Elle ne charge pas les styles automatiquement. Le générateur `scripts/generate-exports.js` reste la source des exports : modifier l’inventaire `scripts/ui-entrypoints.mjs`, puis exécuter le générateur ; ne pas éditer manuellement `src/entries/*`.

## Validation reproductible

Ces commandes utilisent les dépendances déjà verrouillées, sans installation de consommateur ni accès au registre :

```sh
npm run build
node --test --test-concurrency=1 scripts/check-ui-package.mjs
MAIRIE_PACKAGE_NEXT_FIXTURE=1 node --test --test-concurrency=1 scripts/check-ui-package.mjs
```

La deuxième commande teste le vrai tarball, ses imports Node ESM/CJS, les types NodeNext et Bundler, le partage de contexte, les chemins CSS, le générateur exécuté deux fois, les références aux chunks/maps/déclarations et l’absence de fichiers de développement. La troisième ajoute un vrai build Next App Router : page serveur appelant `next`, enfant client utilisant le fournisseur racine et le hook par module, rendu précompilé et inspection du JavaScript navigateur. La fixture Next est explicitement ignorée sans sa variable d’activation ; les autres tests ne prouvent pas à eux seuls une frontière RSC valide.

Pour comparer les graphes de production, construire séparément la révision de référence `b055ca66fcaf069abf2cecf288458f222d0675cc` et le candidat avec le même Node, les mêmes dépendances et les mêmes corrections de style :

```sh
node scripts/measure-ui-package.mjs --package-root=/chemin/reference --entry-mode=root --label=reference --output=/chemin/preuves/reference.json
node scripts/measure-ui-package.mjs --entry-mode=root --label=candidat-racine --output=/chemin/preuves/candidat-racine.json
node scripts/measure-ui-package.mjs --entry-mode=modules --label=candidat-modules --output=/chemin/preuves/candidat-modules.json
```

Les quatre scénarios importent un bouton, les primitives de retour, les paramètres, puis une composition paramètres/tableau de bord/structure. Le rapport additionne chaque fichier JavaScript émis et ses chunks transitifs, en octets bruts, gzip et Brotli ; il conserve les métadonnées du graphe. React et Next restent externes. Ces nombres excluent les styles, le runtime Next et les routes réelles : ils ne constituent ni une mesure de JavaScript initial navigateur ni une preuve de LCP. Aucun gain chiffré n’est annoncé avant exécution des trois mesures et de la recette applicative.

### Couleurs sémantiques du candidat (MAIR-526)

Le candidat utilise les rôles du thème municipal dans les composants et dans les styles généraux. Les textes utilisent `text`/`muted`, les cartes `surface`/`surface-raised`, les contrôles `control-background`/`control-border`, et les informations sélectionnées `accent`/`accent-surface`. Les familles succès, avertissement, erreur et violet conservent leurs libellés et leurs icônes. Les palettes décoratives, niveaux de formation, types de fichiers et indicateurs de présence réutilisent ces familles ; la couleur ne remplace pas leur texte.

Les actions bleues utilisent `action-background`, `action-hover-background` et `on-action` : leur fond reste stable en mode sombre. Les actions destructrices et positives ont leurs rôles dédiés. Item, MiniCard et ItemContainer suivent les surfaces communes ; navigation, identité visuelle, aperçu de thème et lecteur média gardent des rôles adaptés à leur contexte. Les anciennes couleurs dans les **sélecteurs** de compatibilité restent des références aux classes des consommateurs existants, pas des déclarations de couleur.

`node scripts/check-ui-colors.mjs` bloque les couleurs fixes UI avant chaque build et parcourt aussi les sources hors composants. `node --test --test-concurrency=1 scripts/ui-color-policy.check.mjs scripts/check-semantic-components.cjs` vérifie le garde et compile les classes des composants réellement rendus : cartes, actions, focus, étoiles sélectionnées/non sélectionnées, avatar, infobulle et fermeture du calendrier, dans les deux thèmes. Ces contrôles ciblés ne certifient pas le contraste de toute application ou une annonce de lecteur d’écran.

Seules les définitions centrales des rôles autorisés et six valeurs contractuelles de `ItemContainer` sont exclues du garde : la liste `bg-green-500`, `bg-blue-500`, `bg-yellow-500`, `bg-red-500`, `bg-purple-500` et son défaut `bg-green-500`. Les valeurs envoyées par `onStatusColorChange` restent identiques. Les couleurs personnalisées reçues par props (`status.color`, `backgroundColor`, `colorClassName`, etc.) restent des données du consommateur ; elles ne sont ni converties ni garanties contrastées. Fixtures, stories et données de démonstration ne sont pas migrées.

La preuve du commit `7b94765` demeure historique. Toute source modifiée nécessite un nouveau build et une nouvelle vérification du tarball. Cette migration n’est pas adoptée par les huit fronts : leurs copies CSS validées restent figées. Publication et adoption restent bloquées par l’audit MAIR-439.
