---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/infrastructure/
files: 54
updated: 2026-12-19T12:37:59.896016+00:00
---

# src/infrastructure/

## Purpose

`src/infrastructure/` is the app's non-UI foundation tier. It holds the HTTP transport layer, the session and permissions store, visitor-preference persistence (consent, theme, tours), runtime and public configuration, observability, and shared utilities. Feature modules and UI code build on it. The module's own rule is that it may not import `ui` (per the tier rules in `eslint.config.ts`).

## Key parts

- **HTTP tier (`http/`)**: Everything between the generated API clients and the network.
  - `index.ts` exports `orvalMutator`, the single function every orval-generated client call goes through.
  - `client.ts` defines the one shared axios instance. It is a leaf and deliberately has no interceptors.
  - `install.ts` registers the interceptors on that instance. It is kept apart from `index.ts` to avoid an import cycle that `npm run check:architecture` rejects. `src/main.ts` calls it once at boot.
  - `interceptors.ts` adds auth, language and analytics-consent headers. It also normalizes every rejection into an RFC 9457 problem envelope, helped by `problem.ts` and `envelope.ts`.
  - `step-up.ts`, `reauth-prompt.ts` and `single-flight.ts` handle `REAUTH_REQUIRED` 401s. They park the request, show one prompt, then replay it.
  - Other request features live in `etag.ts` (`If-Match`), `idempotency.ts` (`Idempotency-Key`), `antibot.ts` (human-challenge token), `passive.ts` (marks non-user requests so staff idle timers work), `keepalive.ts` (unload-time writes) and `download.ts` (server-named files).
  - Contract validation is split across `validate.ts`, `response-schema-map.ts` (lazy-loaded Zod schemas) and `contract-mismatch-text.ts` (shared diagnostic wording).
- **Session and config**:
  - `session.ts` is a Pinia store holding the signed-in viewer and the CASL abilities (tenant and platform). A module registers its own `session` credential here.
  - `config.ts` loads the public `GET /config` once per tab.
  - `runtime-config.ts` reads container-overridable values from `window.__APP_CONFIG`, falling back to `VITE_*` env vars.
- **Visitor preferences and browser state**:
  - `analytics-consent.ts` stores consent in a first-party cookie.
  - `theme-preference.ts` stores the theme override in a cookie.
  - `tour-seen.ts` records seen tours in `localStorage`.
  - `browser-storage.ts` is the single inventory of every cookie and storage key. The privacy page's `#cookies` table renders it.
- **Observability (`observability/`)**: `config.ts` reads the env switches for Grafana Faro and Umami. `store.ts` puts both SDKs behind one consent-driven store. Nothing loads before the visitor consents.
- **Data and content plumbing**:
  - `create-sse-client.ts` wraps `EventSource` with JSON parsing, optional AsyncAPI validation and reconnect.
  - `query-client.ts` is the shared TanStack `QueryClient`, which allows cross-resource cache invalidation.
  - `locale-overrides.ts` fetches runtime i18n overrides and falls back to the bundled `src/locales/*.json`.
  - `static-pages.ts` maps the prose pages (terms, privacy, legal) to route names.
- **`utils/`**: Shared helpers, including error classification and toasts (`errors.ts`), locale-bound formatters, the form-to-wire translation (`forms.ts`), image URL resolution, list-row merge helpers, day-range conversion and the country code list.

## How it connects

- **`src/modules/*`** (account, cart, orders, products, observability, locales and others): Feature modules depend on this tier for HTTP calls, session and abilities, errors, forms and formatters. A module supplies its `session` credential to `session.ts`. The `src/modules/locales/` and `src/modules/observability/` modules pair with `locale-overrides.ts` and the `observability/` directory.
- **`src/ui/`**: This tier may not import `ui`. That is why `reauth-prompt.ts` lives here instead of using `src/ui/dialog.ts` directly, although it follows the same queued-promise pattern.
- **`src/app/` and `src/main.ts`**: The app boot calls `http/install.ts`. The `src/` entry points, and probably the app shell, consume the config, theme and static-page modules.
- **`scripts/` and `scripts/e2e/`, `docs/understand/`**: These are linked in the dependency graph. The code comments point to `docs/understand/request-flow.md` for choosing between error-handling styles and to `docs/understand/tours.md` for tours. The Cypress hook matches the wording in `contract-mismatch-text.ts`.

## Where to start

- `src/infrastructure/http/index.ts`: It shows the `orvalMutator` entry point that every API call uses. Read `http/install.ts` and `http/interceptors.ts` next to see how requests and errors are shaped.
- `src/infrastructure/session.ts`: It holds the viewer and abilities that gate the app, and it shows how modules plug in their session credential.

## Connected modules
```mermaid
flowchart LR
    m_src_infrastructure["src/infrastructure/"]
    m_docs["docs/<br/>25 files"]
    m_docs_understand["docs/understand/<br/>31 files"]
    m_scripts["scripts/<br/>79 files"]
    m_scripts_e2e["scripts/e2e/<br/>35 files"]
    m_src["src/<br/>22 files"]
    m_src_app["src/app/<br/>31 files"]
    m_src_modules["src/modules/<br/>125 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_account_components["src/modules/account/components/<br/>21 files"]
    m_src_modules_api_keys["src/modules/api-keys/<br/>21 files"]
    m_src_modules_cart["src/modules/cart/<br/>89 files"]
    m_src_modules_delivery["src/modules/delivery/<br/>30 files"]
    m_src_modules_inventory["src/modules/inventory/<br/>46 files"]
    m_src_modules_locales["src/modules/locales/<br/>44 files"]
    m_src_modules_notes["src/modules/notes/<br/>40 files"]
    m_src_infrastructure --- m_docs
    m_src_infrastructure --- m_docs_understand
    m_src_infrastructure --- m_scripts
    m_src_infrastructure --- m_scripts_e2e
    m_src_infrastructure --- m_src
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

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs|docs/]] · [[target-repo_docs_understand|docs/understand/]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_e2e|scripts/e2e/]] · [[target-repo_src|src/]] · [[target-repo_src_app|src/app/]] · [[target-repo_src_modules|src/modules/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_account_components|src/modules/account/components/]] · [[target-repo_src_modules_api-keys|src/modules/api-keys/]] · [[target-repo_src_modules_cart|src/modules/cart/]] · [[target-repo_src_modules_delivery|src/modules/delivery/]] · [[target-repo_src_modules_inventory|src/modules/inventory/]] · [[target-repo_src_modules_locales|src/modules/locales/]] · … and 12 more

## Files
- `src/infrastructure/analytics-consent.ts` — Holds the visitor's analytics consent (`unknown` / `granted` / `denied`) in a Pinia store, persisted as a first-party cookie via `@guebbit/js-toolkit`'s `getCookie`/`setCookie`, the same approach `session.ts` uses for `rememberMe`. The answer controls whether Umami and Faro analytics trackers load or are silenced, and when the consent banner appears. Signed-in accounts have their own answer, which overrides the guest cookie.
- `src/infrastructure/browser-storage.ts` — Single inventory of every cookie and storage key the app leaves in a visitor's browser. Each item is one row, written once. The code that sets an item reads its name from here, and the privacy page (`#cookies`) renders the rows as a table. Cookies set by the backend are listed too, because the visitor's browser holds them all the same. The purpose and lifetime text for each row is not stored here. It lives in translation keys `browser-storage.rows.<id>.purpose` and `.lifetime`, so a site can edit the wording at runtime.
- `src/infrastructure/config.ts` — Loads the backend's public (pre-login) configuration from `GET /config` once per tab and holds it in a module-level Vue ref. The config covers session handling (`session`), OAuth providers (`oauthProviders`), the human challenge (`antibot`), the site operator (`operator`) and the Terms in force (`termsVersion`). Several readers share one request: the account credential store (`loadSessionMode`), the OAuth buttons, the human check and the cookie table. The removable shop's `GET /shop` call is deliberately kept out of this file.
- `src/infrastructure/create-sse-client.ts` — A thin wrapper around the browser's `EventSource`. It opens one SSE connection, registers a listener for each typed event name, and JSON-parses every frame. It drops frames that fail to parse. When contract validation is on, it also drops frames that don't match the AsyncAPI payload schema declared for their event. It is the SSE counterpart of `orvalMutator`'s response validation and is gated by the same `VITE_VALIDATE_RESPONSES`. It also reopens the connection when the browser closes it for good.
- `src/infrastructure/http/antibot.ts` — Frontend helpers for forms that sit in front of the backend's `humanChallengeGate`. `.vue` files import this module instead of `@api` directly, because the `no-restricted-imports` lint rule forbids that. It attaches a solved human-challenge token to a request and detects the 403 that means the visitor must solve the challenge and retry the same submit. The paired backend counterpart is `<paired-backend>/src/infrastructure/http/middlewares/human-challenge.ts`.
- `src/infrastructure/http/client.ts` — Defines the single shared axios instance that every generated API client goes through. It is deliberately the leaf of the http tier: configured but inert, with no interceptors and no imports from this app, so importing it can never re-enter `index.ts` during module evaluation.
- `src/infrastructure/http/contract-mismatch-text.ts` — Holds the shared wording for `[contract] … does not match the …` diagnostics. Three producers emit the phrase (the response and request validators, and the SSE client), and the Cypress hook matches it. Keeping it in one place means a rewording can't silently break the hook.
- `src/infrastructure/http/download.ts` — Client-side download support for the shared axios instance. The server names every file it sends via `Content-Disposition` (RFC 6266), so this file turns a blob response carrying that header into a `File` bearing the server's name. Call sites then save `file.name` rather than inventing one. It is a leaf of the http tier: it imports only the header parser (`content-disposition`), `downloadBlob` from `@guebbit/js-toolkit`, and the axios `AxiosResponse` type, nothing else from the app.
- `src/infrastructure/http/envelope.ts` — Type-guard based readers for the `errors` list in an RFC 9457 problem document. Every refusal arrives in this shape, so it lives in the HTTP transport layer rather than in a store. Each reader narrows `unknown` to a plain object and checks keys before using them, so nothing trusts the declared types past the wire. A success has nothing to unwrap: its body is the payload itself.
- `src/infrastructure/http/etag.ts` — Client-side conditional writes. It remembers the `ETag` that GET, PATCH and some POST responses return for a resource. It sends that tag back as `If-Match` on the next PUT/PATCH of the same resource. If someone else changed the record in between, the server answers 412, and a form turns that into "reload". DELETE never carries `If-Match`. It is a leaf of the http tier and imports only `url.ts`.
- `src/infrastructure/http/idempotency.ts` — Manages one reusable `Idempotency-Key` per user intent for guarded write requests. A UUID is minted up front and reused only while the first attempt may still be running or never arrived (lost connection, or `409 IDEMPOTENCY_IN_FLIGHT`). After any answer, including a 5xx, a fresh key is minted. The API stores and replays every answer for a given key, so resending a key after a fault would replay that fault. It follows the same header-merge shape as `withAntibotToken` (`src/infrastructure/http/antibot.ts`).
- `src/infrastructure/http/index.ts` — Public surface of the HTTP tier. It exports `orvalMutator`, the single function every orval-generated API client call goes through (`orval.config.ts` points all generated clients at it). Centralising calls here means there is one place that unwraps responses and one place where request behaviour is configured.
- `src/infrastructure/http/install.ts` — Registers the request and response interceptors on the shared axios `instance`. It lives apart from `index.ts` because the interceptors read the session store, which reads the generated client, which imports `index.ts`'s `orvalMutator`. Keeping the wiring in `index.ts` would create a cycle that `npm run check:architecture` refuses. `src/main.ts` calls it once at boot. A spec that uses the real instance calls it in its own setup.
- `src/infrastructure/http/interceptors.ts` — Defines the axios request and response interceptors for the app's HTTP client. Outgoing requests get auth, language and analytics-consent headers. Every rejection coming back is normalized into one problem-details envelope. Token refresh is deliberately not handled here. It lives in the session credential's `onUnauthorized` in `src/infrastructure/session.ts`.
- `src/infrastructure/http/keepalive.ts` — Sends one last JSON write from a page that is being unloaded. The generated client uses axios, and its XHR requests are canceled when the page goes away. `fetch` with `keepalive: true` can still complete after `pagehide`. `sendBeacon` is not an option because it only does POST and can't carry the bearer header.
- `src/infrastructure/http/passive.ts` — Provides the per-call axios config that marks a request as passive, meaning it was not made by the person acting. The server counts every other request as activity for the staff idle clock. Reads the app makes on its own, such as a token refresh, an abilities re-read or the notifications sync, must carry this header. Otherwise an unattended staff tab would never idle out.
- `src/infrastructure/http/problem.ts` — Builds RFC 9457 problem documents on the client for failures where the server returned no problem of its own (dropped connection, bare proxy error, contract-breaking response). It also reads a problem body that axios delivered as text or a Blob. Everything downstream can therefore handle a single error shape.
- `src/infrastructure/http/reauth-prompt.ts` — A Pinia store holding the open/closed state of the step-up (re-authentication) prompt. It uses the same queued-promise pattern as `src/ui/dialog.ts`, but resolves `void` because a step-up means "a fresh session now exists", not a yes/no. It sits in `infrastructure/` because `step-up.ts` reads it directly and the infrastructure tier may not import `ui` (per the tier rules in `eslint.config.ts`).
- `src/infrastructure/http/response-schema-map.ts` — Route table that maps HTTP method and URL pattern to the Zod schema that validates the response. It can also map a route to a request-body schema. It lets `orvalMutator` call sites be checked against the contract without the mutator knowing which operation it serves. All rows reach the table through `loadResponseSchemas`, never through a static import of `@api/schemas`. This keeps the ~350 KB Zod contract in its own lazy chunk instead of every entry bundle.
- `src/infrastructure/http/single-flight.ts` — Provides a small utility that de-duplicates concurrent async operations. When several callers trigger the same operation while an attempt is still running, they all share that one in-flight promise instead of each starting a new one. The module doc names two users of this pattern: the session credential's token renewal (`onUnauthorized`) and the reauth prompt in `step-up.ts`.
- `src/infrastructure/http/step-up.ts` — Response-error interceptor for the "step-up" re-authentication flow. When a request fails with a 401 carrying the `REAUTH_REQUIRED` error code, it parks the request, shows a single re-auth prompt, and replays the request once a fresh session exists. All other 401s go to the session credential's `onUnauthorized` handler unchanged.
- `src/infrastructure/http/types.ts` — Shared type aliases for the HTTP tier. It defines the request and error payload shapes and the config extension that guards against retry loops. These types are referenced across `interceptors.ts`, the session credential's `onUnauthorized`, and `index.ts`.
- `src/infrastructure/http/url.ts` — Defines the single rule for turning an Axios request URL into the pathname the HTTP layer matches on: it strips the scheme/host and query string and guarantees a leading slash. It is a leaf module, so every consumer that matches URLs uses the same normalization and cannot recognise different sets of URLs.
- `src/infrastructure/http/validate.ts` — Contract validation for `orvalMutator`. It gates and performs Zod parsing of outgoing request bodies and incoming response bodies against the schemas resolved from the response-schema map. The goal is to make the generated API types' promises true at runtime. A mismatch throws in dev, unit and e2e profiles. In production it only reports to observability.
- `src/infrastructure/locale-overrides.ts` — Fetch layer for the runtime half of the app's i18n dictionaries: the language manifest and per-locale overrides edited in the API. Every function resolves to a safe default and never rejects, so the offline-bundled `src/locales/*.json` files stay the floor the app renders from. It lives in the app rather than `@/i18n` because it depends on this app's contract-specific API calls, and `@/i18n` is the extractable tier. With no source registered, it makes no network requests.
- `src/infrastructure/observability/config.ts` — Pure env-var readers for the two telemetry back-ends, Grafana Faro and Umami analytics. Each reader returns `undefined` when its required variable is unset. This is the single opt-in switch that the consumer checks. With neither back-end configured, the build ships the code but calls nothing.
- `src/infrastructure/observability/store.ts` — A Pinia store that puts two lazily initialized, independent telemetry SDKs behind one API. Grafana Faro handles errors, tracing and web-vitals. Umami handles product analytics. The browser only talks to Grafana Alloy's Faro receiver, and Alloy fans out to Loki, Tempo and Prometheus. Using one store instead of two module-level singletons avoids init-order problems, and the store can be called from components and from non-setup code such as stores and the router. The file is consent-driven: nothing is loaded or reported before the visitor consents. Neither SDK is ever told who the visitor is.
- `src/infrastructure/query-client.ts` — Defines the single shared TanStack `QueryClient` used by every `useStructureRestApi` / `useStructureSearchApi` / `useStructureCrudApi` store in the app. Because vue-toolkit 5 keeps no private client, one shared instance is what allows cross-resource cache invalidation (scoped by `resourceKey`).
- `src/infrastructure/runtime-config.ts` — Single reader for deployment values a container can override after the image is built. A generated `config.js` sets `window.__APP_CONFIG` before the bundle loads. In dev, unit tests and `vite preview` there is no `config.js`, so each read falls back to its own `import.meta.env.VITE_*` default. There is no central config object.
- `src/infrastructure/session.ts` — Pinia store for the viewer that gates the app. It holds a minimal projection of who is signed in and the two CASL abilities (tenant and platform) that every screen is gated on. It does not prove a session. A module declares that as its `session` credential, which is registered here. With no credential registered, the app is a guest everywhere.
- `src/infrastructure/static-pages.ts` — Single source of truth for the site's prose pages (terms, privacy, legal) and for converting a page name into its router route name. The router, the footer, and pages that cross-link siblings all read from here, so the name-to-route mapping lives in one place.
- `src/infrastructure/theme-preference.ts` — Persists the visitor's explicit light/dark theme override in a first-party cookie. It uses `getCookie`/`setCookie` from `@guebbit/js-toolkit` rather than `localStorage`. The module doc says the boot theme is picked from it before first paint.
- `src/infrastructure/tour-seen.ts` — Remembers which guided tours this browser has already shown, so a tour is not repeated. State lives in `localStorage` as one JSON record, `{ savedAt, keys }`. It is a remembered interface choice, so it needs no consent. It is per browser, so a new device shows the tour again. See `docs/understand/tours.md`.
- `src/infrastructure/utils/country-codes.ts` — Holds the full ISO 3166-1 alpha-2 country code list as a static constant. It is reference data, not logic, so the repo keeps it as a plain constant instead of taking on a dependency. `i18n-iso-countries` was considered and rejected because its last release falls outside the repo's 12-month maintenance window for dependencies.
- `src/infrastructure/utils/day-range.ts` — Converts a calendar day string (`YYYY-MM-DD`, as held by a date input or carried in the URL) into the first or last instant of that day. It exists to feed the staff lists' `…From` / `…To` filters, which take instants that are inclusive at both ends. The functions are pure.
- `src/infrastructure/utils/errors.ts` — Shared error-handling helpers for the app. It binds the app's fallback wording to the toolkit's `extractErrorMessage`, classifies rejected API calls (no answer vs. answered, retryable, idempotency-related), and provides `notifyErrorMessages`, the toast + Faro pair used for ambient failures (list refreshes, background polls). Blocked workflows (save, delete, lookup) use `useBlockingError` instead, which reuses `getErrorMessage` but keeps the error local and renders it through `InlineErrorAlert`. See `docs/understand/request-flow.md` for choosing between them.
- `src/infrastructure/utils/formatters.ts` — Locale-bound display formatters. Each function binds the pure `formatXBase` helpers from `@guebbit/js-toolkit` (or `Intl` directly) to the app's active locale and a shared empty-value glyph, so call sites never restate either.
- `src/infrastructure/utils/forms.ts` — The form-to-wire boundary. Translates form state into API request bodies: on the wire `null` clears an optional field (RFC 7396), an omitted key leaves it untouched, and `''` is legal only where the schema allows it. Text inputs know none of this, so this file translates once, using the loaded record to decide what changed and the generated Zod schema to decide how "empty" is spelled.
- `src/infrastructure/utils/images.ts` — Turns the image paths an API record carries (`imageUrl` or `thumbnailUrl`) into something `<img src>` can use. It resolves server-relative paths to absolute URLs on the API host, and it supplies a bundled placeholder for records that have no image. Both functions answer the same question: what does `<img src>` get?
- `src/infrastructure/utils/list-row.ts` — Helpers for staff list rows that are stored with the toolkit's `partial` merge. That merge overlays a row on the full cached record, so a key the row omits (the API means "unset", never sends `null`) would keep its stale cached value. This file makes omissions explicit and flags cached records that a list row has contradicted.
- `src/infrastructure/utils/logger.ts` — The single module in the app allowed to touch `console` (`no-console` is an error elsewhere). It gates every write behind a severity ceiling and, for `debug`/`info`, an opt-in scope set. Both are read once from config at module load.
- `src/infrastructure/utils/money.ts` — Pure helpers for money amounts as the API sends them: decimal strings written at the currency's own scale (`"19.90"`, JPY `"1000"`, KWD `"1.500"`). Because the text carries its scale, the client needs no currency table. Arithmetic runs on whole minor units in `BigInt` and is written back at the same scale, so no float touches an amount. No Vue dependency.
- `src/infrastructure/utils/request-ticket.ts` — Orders the answers of concurrent requests that write the same piece of state. Each request takes a ticket when it is sent, and its answer is applied only if no fresher answer has been applied since, so a slow, older response cannot overwrite a newer one. A reset acts as a barrier that invalidates every earlier ticket, which keeps a late answer for a previous person out of the next person's store. The module is pure: no Vue, no timers.
- `src/infrastructure/utils/safe-storage.ts` — Wraps Web Storage (`localStorage` / `sessionStorage`) and `JSON.parse` so callers never have to handle exceptions. Both can throw (blocked storage, full quota, malformed text), and every caller treats a throw as "nothing saved", so the `try/catch` lives here once and the helpers return `undefined` or do nothing instead.
- `src/infrastructure/utils/same-origin-path.ts` — Provides the single check a sign-in screen runs before following a `?continue=` query value: is it a relative path on this site? It lives in a shared utility so every sign-in module applies the same rule. It guards against open-redirect and phishing links built around `?continue=`.
- `src/infrastructure/utils/single-flight.ts` — Provides `singleFlight`, a small guard that drops a repeat call to an async handler while the first call is still unsettled. It exists for confirm-then-write handlers: the dialog store queues questions, so two quick presses on a trigger would ask twice and then write twice. `:disabled="loading"` cannot prevent this alone, because the attribute only updates on the next render.
- `src/infrastructure/utils/sort.ts` — Pure helpers for the server's `sort` grammar (JSON:API style, e.g. `-price,title`) and its two client-side shapes: the CSV string held in a URL or filter box, and Vuetify's `{ key, order }[]` model edited by a table header. It exists so every list page shares one reading of the grammar.
- `src/infrastructure/utils/uploads.ts` — Client-side mirror of the backend's image-upload limits, plus a reusable Zod rule built from them. It is a UX affordance only: it spares users from waiting out a large upload just to be rejected. The backend independently re-checks Content-Type and magic bytes.
- `src/infrastructure/utils/use-ambient-error.ts` — Provides the error handler for background (fire-and-forget) reads that fail. Instead of blocking the UI, the failure surfaces as an ambient toast notification. The module doc describes it as the "ambient" half of the blocked-vs-ambient failure strategy in `docs/understand/request-flow-strategies.md`. `useMissingRecord` is the "record is not there" counterpart. The doc also says failures are reported to Faro.
- `src/infrastructure/utils/use-blocking-error.ts` — A Vue composable holding the error state for a single blocked workflow (a failed save, delete, refund or lookup, or a lookup that returned nothing). It is the inline counterpart to toast-based error handling: the message stays next to the form or panel it blocked, and real failures are still reported to Faro. It lives in `infrastructure` rather than `ui/composables` because it touches observability, which the `ui` tier may not import (per the ESLint tier boundary rules).
- `src/infrastructure/utils/use-link-token.ts` — Helpers for a one-time token carried in the URL fragment (`#token=…`) of a mailed link. A fragment is never sent to a server, so it avoids access logs, proxy logs and `Referer` headers. The remaining exposure is the tab's own history and telemetry, which this file closes by stripping the fragment after the token is read.
- `src/infrastructure/utils/use-missing-record.ts` — A composable for record (detail) pages that decides what happens when the API reports a record as missing or forbidden. A 404 or 403 redirects the visitor to the shell's Error page, so the page does not stay on its loading placeholders indefinitely. Any other failure is shown as an ambient toast.
- `src/infrastructure/utils/use-reset-on-viewer-change.ts` — A Vue composable that clears a store holding one person's data when the signed-in viewer changes or leaves. Pinia stores last as long as the tab, so without this a cart or wishlist loaded for one visitor could still be in memory, and visible, when the next visitor signs in on the same tab, until a refetch lands. The cases it covers are a logout, a logout in another tab, and a different account taking over.
- `src/infrastructure/utils/use-stale-record.ts` — A Vue composable that handles what an edit form should do when its save is rejected with HTTP 412 (the record changed on the server since it was loaded). It shows a warning rather than a failure, offers a "reload latest" action, and never resends the stale edit automatically.

---
[[target-repo_INDEX|← target-repo index]]
