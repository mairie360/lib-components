# Runtime shared by the two fronts (MAIR-1246)

After MAIR-1232 two Next fronts remain: `Login_Web_Service` (public sign-in pages, upstream: the authentication API)
and `Mairie360_Web_Service` (the single business front, upstream: the single BFF). This page records the
duplication audit of the two repositories (2026-12-14, `main` of both) and what moved into the lib.

## Method

Every tracked file present in both repositories (604 paths) was compared byte for byte, then the differing source
files were diffed. 517 are identical: 460 under `vendor/` (the zod and braces security backports), 25 tests, 10
docs, 3 workflows, and 19 configuration or asset files. The runtime under `src/` was read file by file.

## Moved into the lib

| Code in the fronts | Now | Front change |
| --- | --- | --- |
| `src/lib/trusted-client-ip.ts` (both, same function) | `trustedClientIpHeaders` of `@mairie360/lib-components/next` | file deleted, imports point to the lib |
| `configuredAuthApiUrl` (Login `src/lib/auth-api.ts`) and `configuredBffUrl` (single front `src/lib/bff-proxy.ts`): the same validation of the upstream URL of the same-origin relay | `configuredServiceUrl(...names)` of `@mairie360/lib-components/next` | both functions become `configuredServiceUrl('AUTH_API_URL')` / `configuredServiceUrl('MAIRIE360_BFF_URL', 'BFF_MAIRIE360_BASE_URL')` |
| Login `src/middleware.ts`: nonce CSP, `no-referrer` and `no-store` on the recovery pages | `createPublicPageGuard({ privatePaths })` of `@mairie360/lib-components/guard` (the single front already used `createAuthGuard`) | middleware is one call plus its `config` |
| `next.config.ts` (both, identical but for `transpilePackages`) | `createFrontNextConfig({ transpilePackages })` and `frontSecurityHeaders` of the new `@mairie360/lib-components/next-config` entry (imports nothing) | config is one call |

`configuredServiceUrl` keeps the fronts' rule: the first variable that is set wins (`??`, an empty value stops the
search), the value is kept as written, trimmed and without trailing slashes, and anything that could send requests
elsewhere (not HTTP(S), credentials, query string, fragment) gives `''`, which the routes answer with an uncached 503.
`tests/kit/front-runtime.test.mjs` replays the cases the fronts tested on their copies.

## Already shared before this ticket

The same-origin relay itself (`proxyPublishedBffRequest`), the session cookies, refresh, resume and logout handlers
(`next`), the CSP builder and nonce (`shared`), the authenticated page guard (`guard`), the instance providers
(`react`), the appearance cookie (`theme`) and the public shell pieces (`Footer`, `PublicBackdrop`).

## Left in each front, and why

- **Root layouts.** The two shells differ (a public card with the legal footer, against `AppFrame` fed by the
  session); the lines they have in common are already lib calls. `next/font` loaders, `metadata` and `dynamic` must be
  static exports of the app's own `layout.tsx`.
- **Middleware `config.matcher`** and **`src/app/[...path]/route.ts`**: Next reads them statically from the front's
  files; each is one line.
- **What each relay forwards**: Login relays only its probes (`relayed-paths.ts`), the single front its contract
  ordered by specificity without the server-only session routes (`contract-paths.ts`) and owns the session
  (`session-owner.ts`). Front-specific by design.
- **Icons** (`favicon.ico`, `icon.png`, `apple-icon.png`): served by each origin from its `public/` and `src/app/`.
- **Repository tooling** (vendor backports, CI policy tests, workflows, eslint / postcss / tsconfig, docs): not
  runtime code. A component library cannot carry a front's CI policy; the vendor backports of zod and braces are
  identical in both repositories and should go away with their upstream fixes (or move to `mairie360/CICD`), not into
  the lib. Out of scope here.

## Fate of the front template

Decision: **archive `mairie360/Front_End_Template`** once this release is adopted. Its only lasting contribution, the
shared front kit (Front_End_Template#15), already lives in the lib (`next`, `guard`, `browser`, `shared`, `react`,
`theme`, see `module-packaging.md`), and with two fronts left a template would only drift from them. A new front
starts from these lib entries and the skeleton of `Login_Web_Service` (the smaller one). Archiving the repository is
an organisation setting, done by hand after the merge.
