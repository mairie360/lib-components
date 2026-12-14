# Runtime commun aux deux fronts (MAIR-1246)

Après MAIR-1232, il reste deux fronts Next : `Login_Web_Service` (pages publiques de connexion, amont : l’API
d’authentification) et `Mairie360_Web_Service` (le front métier unique, amont : le BFF unique). Cette page consigne
l’audit de duplication des deux dépôts (14/12/2026, `main` des deux) et ce qui a rejoint la lib.

## Méthode

Chaque fichier suivi présent dans les deux dépôts (604 chemins) a été comparé octet par octet, puis les fichiers
source différents ont été comparés ligne à ligne. 517 sont identiques : 460 sous `vendor/` (rétroportages de sécurité
de zod et braces), 25 tests, 10 docs, 3 workflows et 19 fichiers de configuration ou ressources. Le runtime de `src/`
a été lu fichier par fichier.

## Déplacé dans la lib

| Code des fronts | Désormais | Changement côté front |
| --- | --- | --- |
| `src/lib/trusted-client-ip.ts` (les deux, même fonction) | `trustedClientIpHeaders` de `@mairie360/lib-components/next` | fichier supprimé, imports vers la lib |
| `configuredAuthApiUrl` (Login, `src/lib/auth-api.ts`) et `configuredBffUrl` (front unique, `src/lib/bff-proxy.ts`) : la même validation de l’URL de l’amont du relais de même origine | `configuredServiceUrl(...noms)` de `@mairie360/lib-components/next` | les deux fonctions deviennent `configuredServiceUrl('AUTH_API_URL')` / `configuredServiceUrl('MAIRIE360_BFF_URL', 'BFF_MAIRIE360_BASE_URL')` |
| `src/middleware.ts` de Login : CSP à nonce, `no-referrer` et `no-store` sur les pages de récupération | `createPublicPageGuard({ privatePaths })` de `@mairie360/lib-components/guard` (le front unique utilisait déjà `createAuthGuard`) | le middleware tient en un appel plus son `config` |
| `next.config.ts` (les deux, identiques sauf `transpilePackages`) | `createFrontNextConfig({ transpilePackages })` et `frontSecurityHeaders` de la nouvelle entrée `@mairie360/lib-components/next-config` (aucun import) | la configuration tient en un appel |

`configuredServiceUrl` garde la règle des fronts : la première variable définie l’emporte (`??`, une valeur vide
arrête la recherche), la valeur est gardée telle qu’écrite, sans espaces ni barres obliques finales, et tout ce qui
pourrait envoyer les requêtes ailleurs (autre que HTTP(S), identifiants, chaîne de requête, fragment) donne `''`,
auquel les routes répondent par un 503 non mis en cache. `tests/kit/front-runtime.test.mjs` rejoue les cas que les
fronts testaient sur leurs copies.

## Déjà partagé avant ce ticket

Le relais de même origine lui-même (`proxyPublishedBffRequest`), les cookies de session et les handlers de
renouvellement, de reprise et de déconnexion (`next`), la construction de la CSP et du nonce (`shared`), la garde des
pages authentifiées (`guard`), les fournisseurs de l’instance (`react`), le cookie d’apparence (`theme`) et les pièces
publiques du cadre (`Footer`, `PublicBackdrop`).

## Resté dans chaque front, et pourquoi

- **Layouts racine.** Les deux cadres diffèrent (une carte publique avec le pied de page légal, contre `AppFrame`
  alimenté par la session) ; leurs lignes communes sont déjà des appels à la lib. Les chargeurs `next/font`,
  `metadata` et `dynamic` doivent être des exports statiques du `layout.tsx` de l’application.
- **`config.matcher` du middleware** et **`src/app/[...path]/route.ts`** : Next les lit statiquement dans les fichiers
  du front ; chacun tient en une ligne.
- **Ce que relaie chaque front** : Login ne relaie que ses sondes (`relayed-paths.ts`), le front unique son contrat
  trié par spécificité sans les routes de session réservées au serveur (`contract-paths.ts`), et il possède la
  session (`session-owner.ts`). Propre à chaque front par construction.
- **Icônes** (`favicon.ico`, `icon.png`, `apple-icon.png`) : servies par chaque origine depuis son `public/` et
  `src/app/`.
- **Outillage des dépôts** (rétroportages `vendor/`, tests de politique CI, workflows, eslint / postcss / tsconfig,
  docs) : ce n’est pas du code d’exécution. Une bibliothèque de composants ne peut pas porter la politique CI d’un
  front ; les rétroportages de zod et braces, identiques dans les deux dépôts, doivent disparaître avec leurs
  correctifs amont (ou rejoindre `mairie360/CICD`), pas la lib. Hors périmètre ici.

## Sort du template de front

Décision : **archiver `mairie360/Front_End_Template`** une fois cette version adoptée. Son seul apport durable, le kit
commun des fronts (Front_End_Template#15), vit déjà dans la lib (`next`, `guard`, `browser`, `shared`, `react`,
`theme`, voir `module-packaging.md`), et avec deux fronts restants un template ne ferait que diverger d’eux. Un nouveau
front part de ces entrées de la lib et du squelette de `Login_Web_Service` (le plus petit). L’archivage du dépôt est un
réglage de l’organisation, fait à la main après la fusion.
