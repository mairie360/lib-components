# Shared frontend session server

MAIR-266 uses the separate `@mairie360/lib-components/next` entry for Next route handlers; since MAIR-126 it is the former `@mairie360/front-kit/next` (adds the peer `refresh` / `resume` handlers), next to the `guard`, `browser`, `shared`, `react` and `theme` entries (see `docs/en/module-packaging.md`). Next is an optional peer; the React UI entry and its styles stay separate. Install the actual published library release before migrating a consumer.

The User protocol comes from the published `a416b4ea37f54566260e7b926b920f31799cb91e` contract, observed in Dev on 10 October 2026. Its `/auth/refresh` accepts `refresh_token` and returns `message` with rotated credentials in HttpOnly cookies. `/auth/logout` accepts the refresh token, reports `session_revoked` and may return the Keycloak end-session URL. The test fixture contains exact selected operations and transitive schemas from that export. The earlier published User0.5 message-only logout remains local expiry with server revocation explicitly unconfirmed.

## Authentication API upstream

The Login front calls the authentication API without a BFF. Giving `authApiUrl` (instead of `userBffUrl`) to `createSessionRefreshHandler` and `createSessionLogoutHandler` makes that API the upstream, with its own protocol: `POST /api/v1/sessions/refresh` takes `refresh_token` and answers the access JWT in the `Authorization: Bearer` header and the rotated refresh token in the body; `POST /api/v1/auth/logout` takes `refresh_token` and answers `204`. The refresh token alone ends the session, so an expired access JWT is not renewed before a logout, and a logout without a refresh cookie only clears the cookies (`session_revoked: false`). The API answers its refusals in `text/plain`: only their status is relayed. Everything the browser sees is unchanged: guards, cookies, messages, the shared renewal table and its invalidation on logout. `sessionUpstream(config)` tells which upstream a configuration selects. Tests: `src/__tests__/ServerSessionAuthApi.test.ts`.

## Session owned through a BFF

The single business front owns the session cookies itself and talks to one BFF only, which relays the authentication API's protocol unchanged under `POST /auth/refresh` and `POST /auth/logout`. Giving `sessionBffUrl` (and neither `authApiUrl` nor `userBffUrl`) to `createSessionRefreshHandler` and `createSessionLogoutHandler` makes that BFF the upstream: same bodies, same `Authorization` header and same `204` as the authentication API, on the BFF's paths (`sessionPaths(config)`); `sessionUpstream(config)` reports it with `viaBff: true`. `authApiUrl` keeps precedence when both are set.

Such a front never asks Login to renew its session. `proxyPublishedBffRequest` takes the same configuration as `session`: a 401 is then renewed in process through the shared renewal table (the one its `/api/auth/refresh` route uses), the request is replayed once with the new JWT and the rotated cookies are set on the answer (`renewedSessionCookies`); `loginUrl` is not needed. `createSessionResumeHandler` takes it as `session` too and only uses `loginUrl` to send a lost session to the sign-in page. Refusals keep their meaning: 409 is a renewal by another tab (`X-Mairie360-Refresh-Superseded`), 401 asks for a new sign-in (`X-Mairie360-Login-Required`), anything else is a 503; a secure deployment without the shared cookie domain renews nothing. Tests: `src/__tests__/ServerSessionBff.test.ts`.

## Ownership and request flow

Login mounts `createSessionRefreshHandler` and `createSessionLogoutHandler` at `/api/auth/refresh` and `/api/auth/logout`. Configure the existing User BFF URL, the existing shared cookie domain and the eight authorized public frontend origins. These POSTs require JSON, an authorized Origin and same-origin or same-site metadata. They read refresh credentials from HttpOnly cookies. The handlers emit a secure, Strict access cookie on `/`, bounded by JWT/upstream expiry, and a session-only refresh cookie on `/api`.

Each frontend mounts its published-contract proxy under `/api/bff`. Its existing request adapter uses that prefix so the browser sends the `/api` refresh cookie. `proxyPublishedBffRequest` matches declared methods and paths, preserves request bytes/query parameters and removes browser cookies, hop headers and untrusted IP headers before reaching the BFF. A cookie session takes precedence over a browser bearer. A401 delegates renewal to Login, then retries the same operation once. A second401 marks the response for Login navigation; a403 preserves the permission refusal. A business outage after successful rotation still delivers the new cookie pair.

Other fronts mount `createSessionLogoutProxy` for their explicit same-origin logout POST. Login performs User revocation and the owner expires the shared cookie scopes. Clients must keep `session_revoked=false` visible as an unconfirmed server closure. A logout always clears the session cookies, even when the upstream refuses, does not answer or answers out of protocol: the answer then carries its error status and `session_revoked: false`, so that the next person on a shared computer never inherits the session, and the client leaves for the sign-in page whatever the outcome. Navigate to a returned `logout_url` only after the validated owner response; the server accepts the published Keycloak end-session path in the configured instance domain and an authorized post-logout origin.

The Login process shares a bounded, token-hashed flight table across route bundles. Concurrent frontend contexts use one User renewal. Old and rotated keys share a short handover, bounded by the actual access expiry; explicit logout invalidates both and prevents an in-flight renewal from completing as success. Expired entries are removed on subsequent renewal. Raw credentials remain in server memory and response cookies; they are never returned in a JSON session body.

## Verification and deployment limits

Tests execute real Next request/response classes, validate fixtures with the selected published schema and exercise eight frontend contexts, concurrency, rotation, cookie attributes, expiry, refusals, one replay, logout and malformed receipts. These are local protocol tests, separate from authenticated Dev acceptance.

The current Dev chart defines one steady Login replica and permits frontend HTTPS egress. A rolling update can temporarily run two Login processes; process memory does not provide distributed coordination during that overlap or horizontal scaling. Those states require separate validation or durable coordination before claiming a cross-process guarantee. Do not change API/BFF sources, their configuration, network protections or RGAA checks to obtain it. Deployed account, persistence, session revocation and Keycloak closure remain separate evidence.

## Host-only session cookies and the session handoff

The session cookies are **host-only**: in a secure deployment (`cookieOptions().secure`) they are named
`__Host-accessToken` (`Path=/`) and `__Secure-refreshToken` (`Path=/api`), `Secure`, `HttpOnly`, `SameSite=Strict`,
and never carry a `Domain`, so no other sub-domain of the instance receives them or can plant them. Over plain HTTP
(local development) the prefixes cannot be used and the plain names `accessToken` / `refreshToken` stay. The handlers,
the proxy of a front that owns its session and the guard (`secureCookies`, production by default) read only the names
of their mode (`sessionCookieNames`, `requestSessionTokens`); a plain-named cookie is ignored in a secure deployment.
`cookieOptions().domain` no longer scopes the cookies: it validates the end-session URL and, in a secure deployment,
expires the pair the former fronts shared on that parent domain each time cookies are set or cleared.

Login and the business front are two hosts, so the session crosses over with a one-time code. Login trades its refresh
token for a code (`requestSessionHandoff`: `POST /api/v1/auth/session/handoff` of the authentication API, `201 { code }`;
the refresh token is rotated, Login then drops its own cookies) and sends the browser to
`sessionHandoffUrl(frontUrl, code, next)`, the business front's `GET /api/auth/handoff?code=…&next=…`. That route
(`createSessionHandoffHandler`) accepts only a navigation from a sibling front (`Sec-Fetch-Site: same-site`), a local
document path as `next` (`localDestination`, as `/api/auth/resume`) and a well-formed code; it exchanges the code once
(`POST /auth/exchange` of its BFF, or `/api/v1/auth/session/exchange` of the authentication API) with the browser's
`User-Agent` and the trusted forwarding headers, sets its own host-only cookies and redirects (`303`, `Referrer-Policy:
no-referrer`) to `next`. A spent or expired code (`401`) goes back to Login with `redirect=<next>`; a limit (`429` with
`Retry-After`) or an outage answers JSON without cookies. Tests: `src/__tests__/ServerSessionHandoff.test.ts`.

## The guard verifies the session JWT

`createAuthGuard` (`guard` entry) takes `publicKey`, the authentication service's `JWT_PUBLIC_KEY` (Ed25519 SPKI PEM,
several blocks during a rotation, `\n`-escaped line breaks accepted). The access cookie counts as a session only once
`verifySessionJwt` (`jose`, EdDSA only, issuer `mairie360-core`, audience `mairie360`, `exp`) accepts it with one of
those keys; a forged cookie with a future `exp` is handled like an expired one (data paths `401`, documents to
`/api/auth/resume`). Without a usable key every page answers `503` instead of trusting unverified claims. The guard is
asynchronous. Pages that show something from the claims (the role, the Administration entry) read them through
`verifySessionJwt` too (exported by the `guard` and `next` entries), never by decoding the cookie. The BFF still
verifies the token and authorizes every piece of data.
