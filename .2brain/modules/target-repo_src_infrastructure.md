---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/infrastructure/
<<<<<<< HEAD
files: 54
updated: 2026-12-14T15:17:17.652874+00:00
=======
files: 13
updated: 2026-12-19T06:52:54.463237+00:00
>>>>>>> core
---

# src/infrastructure/

## Purpose

<<<<<<< HEAD
`src/infrastructure/` is the app's non-UI plumbing tier. It holds the HTTP transport layer (a single shared axios instance plus interceptors, validation, concurrency and error handling), the session and consent stores, public backend config, runtime config, telemetry, SSE, query caching, locale-override fetching, and small browser-persistence and formatting helpers. Per the tier rules in `eslint.config.ts`, it may not import `ui`, which is why even the reauth prompt store lives here.

## Key parts

- **HTTP tier (`http/`)**
  - `client.ts` is the shared axios instance. It is a leaf with no interceptors and no app imports.
  - `index.ts` exports `orvalMutator`, the one function every generated API client goes through. It merges, optionally validates, sends and unwraps each request.
  - `install.ts` registers the interceptors on the instance. It is separate from `index.ts` to avoid an import cycle.
  - `interceptors.ts` attaches auth, language and analytics-consent headers on the way out. On the way back it normalizes every rejection to a problem-details envelope.
  - `step-up.ts` and `reauth-prompt.ts` handle the `REAUTH_REQUIRED` 401 flow: one prompt is shown and the request is replayed.
  - `single-flight.ts` de-duplicates concurrent async operations.
  - Request-semantics helpers: `etag.ts` (`If-Match` optimistic concurrency), `idempotency.ts` (reusable `Idempotency-Key`), `passive.ts` (marks non-user requests so they don't reset the staff idle clock), `keepalive.ts` (a last write during page unload), `antibot.ts` (human-challenge token), `download.ts` (`Content-Disposition` filenames).
  - Contract validation: `validate.ts` and `response-schema-map.ts` (a lazy-loaded Zod route table), with the shared wording in `contract-mismatch-text.ts`.
  - Error shape: `problem.ts`, `envelope.ts` and `types.ts` build and read RFC 9457 problem documents.
  - `url.ts` is the single URL normalization rule.
- **Session and config**
  - `session.ts` is the Pinia store for the signed-in viewer plus the tenant and platform CASL abilities. It defines the `SessionCredential` contract that a sign-in-owning module registers. With none registered, the app is a guest.
  - `config.ts` loads the public `GET /config` once per tab.
  - `runtime-config.ts` reads container-overridable values from `window.__APP_CONFIG`, falling back to `VITE_*`.
- **Consent, storage and observability**
  - `analytics-consent.ts` is the consent store.
  - `browser-storage.ts` inventories every cookie and storage key, and the privacy page renders it.
  - `theme-preference.ts` and `tour-seen.ts` persist small UI choices.
  - `observability/config.ts` and `observability/store.ts` put the consent-gated Faro and Umami SDKs behind one store.
- **Data and live updates**
  - `query-client.ts` is the single shared TanStack `QueryClient`.
  - `create-sse-client.ts` wraps `EventSource` with parsing, optional contract validation and reconnect.
  - `locale-overrides.ts` fetches the language manifest and message overrides. It always resolves to a safe default.
  - `static-pages.ts` maps prose pages to route names.
- **`utils/`** holds shared helpers: `errors.ts` (error classification and `notifyErrorMessages`), `formatters.ts`, `forms.ts` (form state to wire bodies), `images.ts`, `list-row.ts`, `day-range.ts` and `country-codes.ts`. The module lists 14 more files that are not described here.

## How it connects

- **`src/ui/`**: components such as `ReauthDialog.vue` and `AppNavigation.vue` call into this tier. `src/ui/vuetify/index.ts` reads the theme cookie at boot. Infrastructure does not import `ui`, so the reauth prompt store lives here.
- **`src/modules/*`**: feature modules (account, cart, orders, products and so on) use the generated API clients through `orvalMutator` and the shared `QueryClient`. The account module is where the `SessionCredential` lives, with the token and refresh logic. `src/modules/locales/` registers the source that `locale-overrides.ts` reads. `src/modules/observability/` is the feature-side counterpart of the observability store, though the listed evidence does not say how it uses it.
- **`src/app/`**: the shell reads the session store and registers sign-in modules.
- **`docs/understand/`**: `request-flow.md` explains when to use `notifyErrorMessages` and when to use `useBlockingError`. `tours.md` documents `tour-seen.ts`.
- **Repo root**: `orval.config.ts` points all generated clients at `orvalMutator`, and `eslint.config.ts` enforces the tier rules.

## Where to start

- `src/infrastructure/http/index.ts` shows how every API call is merged, validated, sent and unwrapped. Pair it with `install.ts` and `interceptors.ts` to see the cross-cutting behaviour.
- `src/infrastructure/session.ts` shows how the shell and feature modules agree on "who is signed in", and what the `SessionCredential` contract requires.
=======
`src/infrastructure/` holds the app's cross-cutting plumbing: everything that isn't a feature screen but that features depend on. It covers the shared query client, runtime and public backend configuration, the session store, telemetry and consent, and the small browser-persistence helpers (cookies, localStorage). It also holds the SSE wrapper, the runtime i18n override fetchers, and the registry of static prose pages.

## Key parts

- **Session and access**
  - `session.ts` is the Pinia store for the signed-in viewer. It holds a minimal projection of the user and two CASL abilities (tenant and platform).
  - It also defines the `SessionCredential` contract. A module implements this contract to prove a session. The token, cookie, refresh, idle and sign-out logic lives in that module, not here. With no credential registered, everyone is a guest.
- **Configuration**
  - `config.ts` loads the backend's public pre-sign-in config once from `GET /config` and holds it in a module-level ref. It covers session mode, OAuth providers, antibot, operator and Terms version. It does not read anything owned by the removable shop module.
  - `runtime-config.ts` reads deployment values that a container can override after the image is built, through `window.__APP_CONFIG` from a generated `config.js`. It falls back to `import.meta.env.VITE_*` in dev, tests and `vite preview`.
- **Data and transport**
  - `query-client.ts` defines the single shared TanStack `QueryClient`. Sharing it enables cross-resource cache invalidation by `resourceKey`.
  - `create-sse-client.ts` wraps `EventSource`. It registers a listener per typed event and JSON-parses frames, dropping frames that fail to parse. With contract validation on, it also drops frames that don't match the AsyncAPI schema. It reopens the connection when the browser closes it for good.
  - `locale-overrides.ts` fetches the API's language manifest and per-locale message overrides. Every function resolves to a safe default and never rejects.
- **Observability and consent**
  - `observability/config.ts` has pure env readers for Grafana Faro and Umami. An unset variable means that back-end is off.
  - `observability/store.ts` (`useObservabilityStore`) puts both lazily initialised SDKs behind one consent-gated API. Neither SDK is told who the visitor is.
  - `analytics-consent.ts` holds the `unknown` / `granted` / `denied` consent state and persists a guest's answer in a first-party cookie. It drives the consent banner, Umami, Faro and the browsing events.
- **Browser persistence**
  - `browser-storage.ts` is the single inventory of every cookie and storage key the app leaves in the browser. The privacy page's `#cookies` table renders it.
  - `theme-preference.ts` stores the light/dark override in a cookie.
  - `tour-seen.ts` stores which guided tours have been shown. It uses a localStorage JSON record that expires six months after its last change.
- **Static pages**
  - `static-pages.ts` is the source of truth for the terms, privacy and legal pages. It also maps a page name to its router route name.

## How it connects

- **`src/app/`**: The router, footer and pages read `static-pages.ts`. The boot theme comes from `theme-preference.ts`, and the navigation toggle writes it back. The session, config and observability pieces are shared app-level services.
- **`src/modules/locales/`**: `locale-overrides.ts` provides the runtime half of the i18n dictionaries. It lives here, not in `@/i18n`, because it depends on the app's generated `@api` contract, which the extractable i18n tier must not import.
- **`src/infrastructure/utils/`**: A sibling utility module that the dependency graph links to this one. The evidence here doesn't show which files use it.
- **`scripts/lighthouse/`**: The dependency graph links it to this module, but the evidence here doesn't say how.
- **External packages and contracts**: The cookie helpers use `getCookie`/`setCookie` from `@guebbit/js-toolkit`. Modules plug into `session.ts` through `SessionCredential`. `runtime-config.ts` depends on the Docker entrypoint and nginx setup that generate `config.js`.

## Where to start

- `session.ts`: it defines the `SessionCredential` contract and the abilities that gate screens.
- `browser-storage.ts`: it shows everything the app persists in a browser. It is also the pattern that `analytics-consent.ts`, `theme-preference.ts` and `tour-seen.ts` follow.
>>>>>>> core

## Connected modules
```mermaid
flowchart LR
    m_src_infrastructure["src/infrastructure/"]
<<<<<<< HEAD
    m_docs["docs/<br/>25 files"]
    m_docs_understand["docs/understand/<br/>31 files"]
    m_scripts["scripts/<br/>71 files"]
    m_scripts_e2e["scripts/e2e/<br/>34 files"]
    m_src["src/<br/>22 files"]
=======
    m_scripts_lighthouse["scripts/lighthouse/<br/>13 files"]
>>>>>>> core
    m_src_app["src/app/<br/>31 files"]
    m_src_modules["src/modules/<br/>108 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_account_components["src/modules/account/components/<br/>21 files"]
    m_src_modules_api_keys["src/modules/api-keys/<br/>21 files"]
    m_src_modules_cart["src/modules/cart/<br/>89 files"]
    m_src_modules_delivery["src/modules/delivery/<br/>30 files"]
    m_src_modules_inventory["src/modules/inventory/<br/>46 files"]
    m_src_modules_locales["src/modules/locales/<br/>44 files"]
<<<<<<< HEAD
    m_src_modules_notes["src/modules/notes/<br/>40 files"]
    m_src_infrastructure --- m_docs
    m_src_infrastructure --- m_docs_understand
    m_src_infrastructure --- m_scripts
    m_src_infrastructure --- m_scripts_e2e
    m_src_infrastructure --- m_src
=======
    m_src_infrastructure --- m_scripts_lighthouse
>>>>>>> core
    m_src_infrastructure --- m_src_app
    m_src_infrastructure --- m_src_modules
    m_src_infrastructure --- m_src_modules_account
    m_src_infrastructure --- m_src_modules_account_components
    m_src_infrastructure --- m_src_modules_api_keys
    m_src_infrastructure --- m_src_modules_cart
    m_src_infrastructure --- m_src_modules_delivery
    m_src_infrastructure --- m_src_modules_inventory
    m_src_infrastructure --- m_src_modules_locales
    m_src_infrastructure --- m_src_modules_notes
    style m_src_infrastructure stroke-width:3px
```

<<<<<<< HEAD
[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs|docs/]] · [[target-repo_docs_understand|docs/understand/]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_e2e|scripts/e2e/]] · [[target-repo_src|src/]] · [[target-repo_src_app|src/app/]] · [[target-repo_src_modules|src/modules/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_account_components|src/modules/account/components/]] · [[target-repo_src_modules_api-keys|src/modules/api-keys/]] · [[target-repo_src_modules_cart|src/modules/cart/]] · [[target-repo_src_modules_delivery|src/modules/delivery/]] · [[target-repo_src_modules_inventory|src/modules/inventory/]] · [[target-repo_src_modules_locales|src/modules/locales/]] · … and 12 more

## Files
- `src/infrastructure/analytics-consent.ts` — Holds the visitor's analytics consent (`unknown` / `granted` / `denied`) in a Pinia store, persisted as a first-party cookie via `@guebbit/js-toolkit`'s `getCookie`/`setCookie`, the same approach `session.ts` uses for `rememberMe`. The answer controls whether Umami and Faro analytics trackers load or are silenced, and when the consent banner appears. Signed-in accounts have their own answer, which overrides the guest cookie.
- `src/infrastructure/browser-storage.ts` — Single inventory of every cookie and storage key the app leaves in a visitor's browser, including cookies set by the backend. Each item is one row, written once. The code that sets an item reads its name from here, and the privacy page (`#cookies`) renders the rows as a table. Purpose and lifetime text are not stored here. They are translation keys under `browser-storage.rows.<id>`, so wording can be edited at runtime like any other text.
- `src/infrastructure/config.ts` — Loads the backend's public (pre-login) configuration from `GET /config` once per tab and holds it in a module-level Vue ref. The config covers session handling (`session`), OAuth providers (`oauthProviders`), the human challenge (`antibot`), the site operator (`operator`) and the Terms in force (`termsVersion`). Several readers share one request: the account credential store (`loadSessionMode`), the OAuth buttons, the human check and the cookie table. The removable shop's `GET /shop` call is deliberately kept out of this file.
- `src/infrastructure/create-sse-client.ts` — A thin wrapper around the browser's `EventSource`. It opens one SSE connection, registers a listener per typed event name, JSON-parses each frame, and drops frames that fail to parse. With contract validation on, it also drops frames that don't match the AsyncAPI payload schema declared for their event. It also reopens the source with a growing delay when the browser closes it for good, for example after a 401, 429 or 503 on reconnect. The stream then comes back without a page reload.
- `src/infrastructure/http/antibot.ts` — Frontend helpers for forms that call backend endpoints protected by `humanChallengeGate`. `.vue` files use this module instead of importing `@api` directly (`no-restricted-imports`). It attaches a solved human-challenge token to a request and detects the "verification failed" error, so the UI can show the widget and let the visitor retry the same submit.
- `src/infrastructure/http/client.ts` — Defines the single shared axios instance that every generated API client goes through. It is deliberately the leaf of the http tier: configured but inert, with no interceptors and no imports from this app, so importing it can never re-enter `index.ts` during module evaluation.
- `src/infrastructure/http/contract-mismatch-text.ts` — Holds the shared wording for `[contract] … does not match the …` diagnostics. Three producers emit the phrase (the response and request validators, and the SSE client), and the Cypress hook matches it. Keeping it in one place means a rewording can't silently break the hook.
- `src/infrastructure/http/download.ts` — Client-side download support for the shared axios instance. The server names every file it sends via `Content-Disposition` (RFC 6266), so this file turns a blob response carrying that header into a `File` bearing the server's name. Call sites then save `file.name` rather than inventing one. It is a leaf of the http tier: it imports only the header parser (`content-disposition`), `downloadBlob` from `@guebbit/js-toolkit`, and the axios `AxiosResponse` type, nothing else from the app.
- `src/infrastructure/http/envelope.ts` — Type-guard based readers for the `errors` list in an RFC 9457 problem document. Every refusal arrives in this shape, so it lives in the HTTP transport layer rather than in a store. Each reader narrows `unknown` to a plain object and checks keys before using them, so nothing trusts the declared types past the wire. A success has nothing to unwrap: its body is the payload itself.
- `src/infrastructure/http/etag.ts` — Client-side optimistic concurrency for the shared axios instance. It remembers the `ETag` that GET, PATCH and action responses return, and sends it back as `If-Match` on the next PUT/PATCH of the same resource, so the server can answer 412 if someone else changed the record in between. DELETE deliberately carries no `If-Match`. It is a leaf of the http tier and imports only `url.ts`.
- `src/infrastructure/http/idempotency.ts` — Client-side helper for sending write requests with a reusable `Idempotency-Key` header, one key per user intent. A key is kept only while the first attempt may still be running or never arrived (lost connection, or `409 IDEMPOTENCY_IN_FLIGHT`). After any answer, including a 5xx, a fresh key is minted, because the API stores every answer and replays it for the same key, so resending a key after a fault would replay the fault.
- `src/infrastructure/http/index.ts` — The public surface of the http tier. It exports `orvalMutator`, the single function every generated API client call goes through (`orval.config.ts` points all generated clients at it). It centralizes how requests are merged, optionally validated, sent, and unwrapped.
- `src/infrastructure/http/install.ts` — Registers the request and response interceptors on the shared axios `instance`. It lives in its own file, separate from `index.ts`, to avoid an import cycle. The interceptors read the session store, which reads the generated client, which imports `index.ts`'s `orvalMutator`. `npm run check` refuses that cycle.
- `src/infrastructure/http/interceptors.ts` — Axios request/response interceptors for the app's HTTP client. On the way out, they attach auth, language, and analytics-consent headers. On the way back, they normalize every rejection into one problem-details envelope. They contain no refresh logic; that lives in the session credential's `onUnauthorized` in `src/infrastructure/session.ts`.
- `src/infrastructure/http/keepalive.ts` — Provides a way to send one last JSON write while a page is being unloaded. The generated API client uses axios over XHR, which is canceled when the page goes away. `fetch` with `keepalive: true` can still complete after `pagehide`. `sendBeacon` is not an option because it only POSTs and cannot carry the bearer header.
- `src/infrastructure/http/passive.ts` — Provides the per-call axios config that marks a request as passive, meaning it was not made by the person acting. The server counts every other request as activity for the staff idle clock. Reads the app makes on its own, such as a token refresh, an abilities re-read or the notifications sync, must carry this header. Otherwise an unattended staff tab would never idle out.
- `src/infrastructure/http/problem.ts` — Builds RFC 9457-style problem documents on the client for failures where no server problem was returned (dropped connection, bare proxy error, contract-breaking response). It also reads problem bodies that axios delivered as text or Blob. This lets every downstream catch handle a single error shape.
- `src/infrastructure/http/reauth-prompt.ts` — Pinia store holding the open/closed state of the step-up (re-authentication) prompt. It uses the same queued-promise approach as `src/ui/dialog.ts`, but its promise resolves `void` because a step-up answers "a fresh session now exists" rather than yes/no. It lives in `infrastructure/` rather than `ui/` because `step-up.ts` reads it directly and the infrastructure tier may not import `ui` (see `eslint.config.ts` tier rules).
- `src/infrastructure/http/response-schema-map.ts` — A route table that maps an HTTP method and URL pattern to the Zod schema validating that endpoint's response (and optionally its request body). It lets `orvalMutator` validate live responses without knowing which operation it serves. The `@api/schemas` contract (about 350 KB with zod) is only reached through a dynamic `import()` inside `loadResponseSchemas`, so it lands in its own lazy chunk instead of every entry bundle.
- `src/infrastructure/http/single-flight.ts` — Provides a small utility that de-duplicates concurrent async operations. When several callers trigger the same operation while an attempt is still running, they all join that one in-flight promise instead of each starting their own. The module doc names two intended uses: the session credential's token renewal (`onUnauthorized`) and the reauth prompt in `step-up.ts`.
- `src/infrastructure/http/step-up.ts` — Response error interceptor for the step-up flow. When the API answers a 401 with the `REAUTH_REQUIRED` error code, the request is parked, one `ReauthDialog.vue` prompt is shown (single-flight), and the request is replayed once a fresh session exists. Every other 401 is delegated unchanged to the session credential's `onUnauthorized`.
- `src/infrastructure/http/types.ts` — Shared type aliases for the HTTP tier. It defines the request and error payload shapes and the config extension that guards against retry loops. These types are referenced across `interceptors.ts`, the session credential's `onUnauthorized`, and `index.ts`.
- `src/infrastructure/http/url.ts` — Defines the single rule for turning an Axios request URL into the pathname the HTTP layer matches on: it strips the scheme/host and query string and guarantees a leading slash. It is a leaf module, so every consumer that matches URLs uses the same normalization and cannot recognise different sets of URLs.
- `src/infrastructure/http/validate.ts` — Contract validation for `orvalMutator`. It gates and performs Zod parsing of outgoing request bodies and incoming response bodies against the schemas resolved from the response-schema map. The goal is to make the generated API types' promises true at runtime. A mismatch throws in dev, unit and e2e profiles. In production it only reports to observability.
- `src/infrastructure/locale-overrides.ts` — Fetch layer for the runtime half of the app's dictionaries: the language manifest and per-locale message overrides from the API. Every function resolves to a safe default and never rejects, so the bundled `src/locales/*.json` files remain the offline floor the app renders from. It lives in the app, not in the extractable `@/i18n` tier, because the reads are contract-specific (they go through a source registered by the `locales` module). With no source registered, nothing hits the network.
- `src/infrastructure/observability/config.ts` — Pure env-var readers for the two telemetry back-ends, Grafana Faro and Umami analytics. Each reader returns `undefined` when its required variable is unset. This is the single opt-in switch that the consumer checks. With neither back-end configured, the build ships the code but calls nothing.
- `src/infrastructure/observability/store.ts` — A Pinia store (`useObservabilityStore`) that puts two independent, lazily initialised telemetry SDKs behind one API: Grafana Faro (errors, tracing, web vitals) and Umami (product analytics). The browser only talks to Grafana Alloy's Faro receiver. Both SDKs are consent-gated. Faro is not loaded until consent is granted, and Umami loads only after consent, or when the build sets `VITE_UMAMI_REQUIRE_CONSENT=false` and the visitor was never asked. A single store avoids init-order problems and can be called from components and from non-setup contexts such as stores and the router, provided the call is inside a function.
- `src/infrastructure/query-client.ts` — Defines the single shared TanStack `QueryClient` used by every `useStructureRestApi` / `useStructureSearchApi` / `useStructureCrudApi` store in the app. Because vue-toolkit 5 keeps no private client, one shared instance is what allows cross-resource cache invalidation (scoped by `resourceKey`).
- `src/infrastructure/runtime-config.ts` — Single reader for deployment values a container can override after the image is built. A generated `config.js` sets `window.__APP_CONFIG` before the bundle loads. In dev, unit tests and `vite preview` there is no `config.js`, so each read falls back to its own `import.meta.env.VITE_*` default. There is no central config object.
- `src/infrastructure/session.ts` — Pinia store for the viewer that gates the app. It holds a minimal projection of who is signed in, plus the two CASL abilities (tenant and platform) that every screen is gated on. It also defines the `SessionCredential` contract a sign-in-owning module declares to the shell. What actually proves a session (token, cookie, refresh, idle, sign-out) lives in that module, not here. With no credential registered, the app is a guest everywhere.
- `src/infrastructure/static-pages.ts` — Single source of truth for the site's prose pages (terms, privacy, legal) and for the rule that converts a page name into its router route name. The router, the footer, and pages that cross-link their siblings all read from here, so the mapping is defined in exactly one place.
- `src/infrastructure/theme-preference.ts` — Persists the visitor's explicit light/dark theme override in a first-party cookie. It uses `getCookie`/`setCookie` from `@guebbit/js-toolkit`, the same mechanism `analytics-consent.ts` uses for consent, instead of `localStorage` or a new dependency. The boot theme is read once by `src/ui/vuetify/index.ts` before first paint, and the choice is written back by the toggle in `AppNavigation.vue`.
- `src/infrastructure/tour-seen.ts` — Remembers which guided tours this browser has already shown, so a tour isn't repeated. State lives in `localStorage` as a single JSON record `{ savedAt, keys }`. It is treated as a remembered interface choice, so it needs no consent. It is per browser, so a new device shows the tour again. See `docs/understand/tours.md`.
- `src/infrastructure/utils/country-codes.ts` — Holds the full ISO 3166-1 alpha-2 country code list as a static constant. It is reference data, not logic, so the repo keeps it as a plain constant instead of taking on a dependency. `i18n-iso-countries` was considered and rejected because its last release falls outside the repo's 12-month maintenance window for dependencies.
- `src/infrastructure/utils/day-range.ts` — Converts a calendar day string (`YYYY-MM-DD`, as held by a date input or carried in the URL) into the first or last instant of that day. It exists to feed the staff lists' `…From` / `…To` filters, which take instants that are inclusive at both ends. The functions are pure.
- `src/infrastructure/utils/errors.ts` — Shared error-handling helpers for the app. It binds the app's fallback wording to the toolkit's `extractErrorMessage`, classifies rejected API calls (no answer vs. answered, retryable, idempotency-related), and provides `notifyErrorMessages`, the toast + Faro pair used for ambient failures (list refreshes, background polls). Blocked workflows (save, delete, lookup) use `useBlockingError` instead, which reuses `getErrorMessage` but keeps the error local and renders it through `InlineErrorAlert`. See `docs/understand/request-flow.md` for choosing between them.
- `src/infrastructure/utils/formatters.ts` — Locale-bound display formatters. Each function binds the pure `formatXBase` helpers from `@guebbit/js-toolkit` (or `Intl` directly) to the app's active locale and a shared empty-value glyph, so call sites never restate either.
- `src/infrastructure/utils/forms.ts` — The form-to-wire boundary. Translates form state into API request bodies: on the wire `null` clears an optional field (RFC 7396), an omitted key leaves it untouched, and `''` is legal only where the schema allows it. Text inputs know none of this, so this file translates once, using the loaded record to decide what changed and the generated Zod schema to decide how "empty" is spelled.
- `src/infrastructure/utils/images.ts` — Answers one question for `<img src>`: given a record's `imageUrl` or `thumbnailUrl`, what URL should the browser fetch? Server-relative paths returned by the API are resolved against the API origin, and a bundled placeholder is provided for records with no image.
- `src/infrastructure/utils/list-row.ts` — Helpers for staff list rows that are stored with the toolkit's `partial` merge. That merge overlays a row on the full cached record, so a key the row omits (the API means "unset", never sends `null`) would keep its stale cached value. This file makes omissions explicit and flags cached records that a list row has contradicted.
- `src/infrastructure/utils/logger.ts` — The single module in the app permitted to touch `console` (`no-console` is an error elsewhere). It gates every write by a severity ceiling and, for `debug`/`info`, an opt-in scope set. Both are read once from env/runtime config at module load.
- `src/infrastructure/utils/money.ts` — Pure, Vue-free helpers for money as the API sends it: decimal strings written at the currency's own scale (`"19.90"`, JPY `"1000"`, KWD `"1.500"`). Because the string carries its scale, the client needs no currency table. Arithmetic runs on whole minor units in `BigInt` and is written back at the same scale, so no float ever touches an amount.
- `src/infrastructure/utils/request-ticket.ts` — Orders the answers of concurrent requests that write the same piece of state. Each request takes a ticket when it is sent, and its answer is applied only if no fresher answer has been applied since, so a slow, older response cannot overwrite a newer one. A reset acts as a barrier that invalidates every earlier ticket, which keeps a late answer for a previous person out of the next person's store. The module is pure: no Vue, no timers.
- `src/infrastructure/utils/safe-storage.ts` — Wraps Web Storage (`localStorage` / `sessionStorage`) and `JSON.parse` so callers never have to handle exceptions. Both can throw (blocked storage, full quota, malformed text), and every caller treats a throw as "nothing saved", so the `try/catch` lives here once and the helpers return `undefined` or do nothing instead.
- `src/infrastructure/utils/same-origin-path.ts` — Provides the single check a sign-in screen runs before following a `?continue=` query value: is it a relative path on this site? It lives in a shared utility so every sign-in module applies the same rule. It guards against open-redirect and phishing links built around `?continue=`.
- `src/infrastructure/utils/single-flight.ts` — Provides `singleFlight`, a small guard that drops a repeat call to an async handler while the first call is still unsettled. It exists for confirm-then-write handlers: the dialog store queues questions, so two quick presses on a trigger would ask twice and then write twice. `:disabled="loading"` cannot prevent this alone, because the attribute only updates on the next render.
- `src/infrastructure/utils/sort.ts` — Pure helpers for the server's `sort` grammar (JSON:API style, e.g. `-price,title`) and its two client-side shapes: the CSV string held in a URL or filter box, and Vuetify's `{ key, order }[]` model edited by a table header. It exists so every list page shares one reading of the grammar.
- `src/infrastructure/utils/uploads.ts` — Client-side mirror of the backend's image-upload limits, plus a reusable Zod rule built from them. It is a UX affordance only: it spares users from waiting out a large upload just to be rejected. The backend independently re-checks Content-Type and magic bytes.
- `src/infrastructure/utils/use-ambient-error.ts` — Composable that supplies the error handler for fire-and-forget background reads. When such a read fails, the handler shows an ambient toast with the error's messages. It is the "ambient" half of the blocked-vs-ambient failure split described in `docs/understand/request-flow-strategies.md#blocked-vs-ambient-failures`. `useMissingRecord` covers the "record is not there" half.
- `src/infrastructure/utils/use-blocking-error.ts` — A Vue composable holding the error state for a single blocked workflow (a failed save, delete, refund or lookup, or a lookup that returned nothing). It is the inline counterpart to toast-based error handling: the message stays next to the form or panel it blocked, and real failures are still reported to Faro. It lives in `infrastructure` rather than `ui/composables` because it touches observability, which the `ui` tier may not import (per the ESLint tier boundary rules).
- `src/infrastructure/utils/use-link-token.ts` — Helpers for a one-time token carried in the URL fragment (`#token=…`) of a mailed link. A fragment is never sent to a server, so it avoids access logs, proxy logs and `Referer` headers. The remaining exposure is the tab's own history and telemetry, which this file closes by stripping the fragment after the token is read.
- `src/infrastructure/utils/use-missing-record.ts` — A composable for record detail pages that decides what to do when the API reports a record as missing or forbidden. A 404 or 403 redirects the visitor to the shell's Error page, instead of leaving the page stuck on loading placeholders. Any other failure is shown as an ambient toast.
- `src/infrastructure/utils/use-reset-on-viewer-change.ts` — A Vue composable that keeps a Pinia store holding one person's data (e.g. a cart or wishlist) from outliving that person's session. Pinia stores last as long as the tab, so without a reset, the previous visitor's data would show through for the next signed-in person until a refetch lands. The hook calls the store's own reset when the viewer changes or leaves.
- `src/infrastructure/utils/use-stale-record.ts` — A Vue composable that handles what an edit form should do when its save is rejected with HTTP 412 (the record changed on the server since it was loaded). It shows a warning rather than a failure, offers a "reload latest" action, and never resends the stale edit automatically.
=======
[[target-repo_scripts_lighthouse|scripts/lighthouse/]] · [[target-repo_src_app|src/app/]] · [[target-repo_src_infrastructure_utils|src/infrastructure/utils/]] · [[target-repo_src_modules_locales|src/modules/locales/]]

## Files
- `src/infrastructure/analytics-consent.ts` — Holds the visitor's analytics-consent state (`unknown` / `granted` / `denied`) in a Pinia store and persists a guest's answer in a first-party cookie through `@guebbit/js-toolkit`'s `getCookie`/`setCookie`, the same approach `session.ts` uses for `rememberMe`. The answer drives the consent banner, Umami, Faro and the browsing events sent to Umami. It applies only when Umami or Faro is configured.
- `src/infrastructure/browser-storage.ts` — Single inventory of every cookie and storage key the app leaves in a visitor's browser, including cookies set by the backend. Each item is one row, defined once. The code that sets an item reads its name from here, and the privacy page (`#cookies`) renders the rows as a table. Purpose and lifetime text are not stored here. They are translation keys under `browser-storage.rows.<id>`, so they can be edited at runtime like any other text.
- `src/infrastructure/config.ts` — Loads the backend's public (pre-sign-in) configuration once from `GET /config` and holds it in a module-level Vue ref. The config covers the session mode (`session`), OAuth providers (`oauthProviders`), the antibot challenge (`antibot`), the site operator (`operator`) and the Terms version (`termsVersion`). It replaces three separate calls with one shared request. It deliberately reads nothing owned by the removable shop module, because `GET /shop` is that module's own call.
- `src/infrastructure/create-sse-client.ts` — A thin wrapper around the browser's `EventSource`. It opens one SSE connection, registers a listener for each typed event name, JSON-parses each frame, and drops frames that fail to parse. With contract validation on, it also drops frames that don't match the AsyncAPI payload schema declared for their event. It also reopens the connection when the browser closes it for good, which the browser doesn't recover from by itself.
- `src/infrastructure/locale-overrides.ts` — Fetch layer for the runtime half of the app's i18n dictionaries: the API's language manifest and per-locale message overrides. Bundled `src/locales/*.json` files are the offline default; the API stores edited overrides that are merged on top per key. Every function resolves to a safe default and never rejects, so a slow, old or absent API can't block rendering or a locale switch. It lives in the app rather than `@/i18n` because it depends on the app's own generated `@api` contract, which the extractable i18n tier must not import.
- `src/infrastructure/observability/config.ts` — Pure environment-variable readers for the two telemetry back-ends, Grafana Faro and Umami. Each reader returns `undefined` when its required variable is unset, which serves as the single opt-in switch. A build with neither back-end configured ships the code but makes no telemetry calls.
- `src/infrastructure/observability/store.ts` — A Pinia store (`useObservabilityStore`) that puts two independent, lazily-initialized telemetry SDKs behind one API: Grafana Faro (errors, tracing, web-vitals) and Umami (product analytics). The browser talks only to Grafana Alloy's Faro receiver, which fans out to Loki, Tempo and Prometheus. A single store avoids init-order problems and can be called from components as well as non-setup contexts (stores, router), provided the call is inside a function. Both SDKs are consent-gated, and neither is ever told who the visitor is (`setUser` and `identify` are never called).
- `src/infrastructure/query-client.ts` — Defines the single shared TanStack `QueryClient` used by every `useStructureRestApi` / `useStructureSearchApi` / `useStructureCrudApi` store in the app. vue-toolkit 5 keeps no private client, so one shared instance is what enables cross-resource cache invalidation (scoped by `resourceKey`).
- `src/infrastructure/runtime-config.ts` — Single place to read deployment values that a container can override after the image is built. A generated `config.js` (produced by `docker/docker-entrypoint.d/` at container start, served per `docker/nginx.conf`) sets `window.__APP_CONFIG` before the bundle loads. In dev, unit tests and `vite preview` no `config.js` exists, so each read falls back to its own `import.meta.env.VITE_*` default.
- `src/infrastructure/session.ts` — Pinia store for the viewer that gates the app. It holds a minimal projection of who is signed in and the two CASL abilities (tenant and platform) that screens are gated on. It also defines the `SessionCredential` contract a module implements to prove a session. The proof itself (token, cookie, refresh, idle, sign-out) lives in that module, not here. With no credential registered, the app is a guest everywhere.
- `src/infrastructure/static-pages.ts` — Single source of truth for the site's prose pages (terms, privacy, legal) and for converting a page name into its router route name. The router, footer, and pages that cross-link siblings all read from here, so the mapping lives in one place.
- `src/infrastructure/theme-preference.ts` — Persists the visitor's explicit light/dark theme override in a first-party cookie, using `getCookie`/`setCookie` from `@guebbit/js-toolkit`. It uses a cookie rather than `localStorage` or a new dependency. The boot theme is chosen from it before first paint, and the navigation toggle writes it back.
- `src/infrastructure/tour-seen.ts` — Remembers which guided tours this browser has already shown, so a tour isn't repeated. State lives in `localStorage` as a single JSON record `{ savedAt, keys }`. It is treated as a remembered interface choice, so no consent is needed. The record is per browser (a new device sees the tour again) and expires six months after its last change. See `docs/understand/tours.md`.
>>>>>>> core

---
[[target-repo_INDEX|← target-repo index]]
