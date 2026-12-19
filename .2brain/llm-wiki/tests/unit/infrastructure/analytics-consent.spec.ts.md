---
source: tests/unit/infrastructure/analytics-consent.spec.ts
source_sha256: cc562b58944c2c0a03af8faf7b6fe861408e0c342161a70df5a125a424827d54
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
<<<<<<< HEAD
generated_at: 2026-12-14T14:43:12.786361+00:00
=======
generated_at: 2026-12-19T06:36:14.767561+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/analytics-consent.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit spec for the guest analytics-consent store in `src/infrastructure/analytics-consent.ts`. It covers the three consent states, the cookie round-trip via `@guebbit/js-toolkit`'s `setCookie`/`getCookie`/`deleteCookie`, the Umami tracker loading, the Faro switch, and the build-time flag that gates the feature.

## Key elements
- **`cookieJar()`**: helper that parses `document.cookie` into a plain object for assertions.
- **Dynamic import**: `useAnalyticsConsentStore` and `isAnalyticsConsentEnabled` are loaded with top-level `await import(...)` after setup.
- **`beforeEach`**: deletes the `analyticsConsent` cookie (jsdom keeps cookies for the whole file) and installs a fresh Pinia.
- **`useAnalyticsConsentStore`** suite: initial `choice` is `'unknown'`. `grant()`/`deny()` write state and cookie. A new store instance restores the choice from the cookie. An unrecognised cookie value reads as `'unknown'`.
- **`promptOpen, reopen and the Umami tracker`** suite (stubs `VITE_UMAMI_WEBSITE_ID`/`VITE_UMAMI_SRC`, clears `localStorage` and `document.head`):
  - `promptOpen` is true while unknown and after `reopen()`, and false once answered.
  - An account answer set through `setAccountChoice` suppresses the prompt and outranks the cookie (`effective`, `effectiveAnswer`).
  - `syncTracker()` injects a `script[data-website-id]` only after a grant and otherwise sets `localStorage['umami.disabled']='1'`.
  - With `VITE_UMAMI_REQUIRE_CONSENT=false`, a never-asked visitor gets the tracker, but a denial still keeps it off.
- **`spiedObservability()`**: helper that spies `setFaroConsent` on `useObservabilityStore`.
- **`syncTracker while a signed-in account answer is still on its way`** suite: while the `isAuth` hint cookie is present and no account answer has arrived, a stale guest grant starts no tracker and Faro gets `false`. This holds even when `VITE_UMAMI_REQUIRE_CONSENT=false`. Once `setAccountChoice(true)` is called, the tracker follows the account. For a guest the cookie answer applies immediately.
- **`trackUmamiEvent()`**: helper that spies and stubs the observability store's `trackUmamiEvent`.
- **`trackBrowsing`** suite: nothing is sent before an answer, after a denial, or after a withdrawal. Events from before consent are not replayed. After a grant, the event and its data are sent exactly once.
- **`isAnalyticsConsentEnabled`** suite: false when neither `VITE_UMAMI_WEBSITE_ID` nor `VITE_FARO_URL` is set. True if either is set.

## Relationships
No graph neighbors are listed, so no file-level interactions are documented here. The spec's imports are `pinia`, `@guebbit/js-toolkit` cookie helpers, and the modules under test, which it loads through path aliases.

## Notes
- Cookies persist across tests within the file, so cleanup goes through `deleteCookie`. The `isAuth` cookie is removed in an `afterEach` in the account-answer suite.
- Env flags are set with `vi.stubEnv`. Nothing in this file unstubs them, so any restoration depends on Vitest config (not visible here).
- The observability store is imported lazily inside the helpers.
=======
Vitest unit spec for the guest analytics consent store (`src/infrastructure/analytics-consent.ts`). It covers the three consent states, the cookie round-trip, how an account-level answer interacts with the guest one, Umami tracker loading, event tracking, and the build-time flag that gates the feature.

## Key elements
- **`cookieJar()`**: helper that parses `document.cookie` into a plain key/value map.
- **Dynamic import**: `useAnalyticsConsentStore` and `isAnalyticsConsentEnabled` are loaded with top-level `await import(...)`.
- **`spiedObservability()`**: imports the observability store and returns a spy on `setFaroConsent`.
- **`trackUmamiEvent()`**: spies on the observability store's `trackUmamiEvent` (stubbed to a no-op) so tests can count sends.
- **`useAnalyticsConsentStore`** (describe):
  - The initial `choice` is `'unknown'`.
  - `grant()` and `deny()` set state and the `analyticsConsent` cookie.
  - A fresh Pinia instance restores the choice from the cookie.
  - An unrecognised cookie value reads as `'unknown'`.
- **`promptOpen, reopen and the Umami tracker`** (describe):
  - `promptOpen` is true while the choice is unknown and false once answered. `reopen()` opens it again.
  - `setAccountChoice` makes `effective` and `effectiveAnswer` follow the account answer over the cookie, and keeps the prompt closed.
  - `syncTracker()` loads the Umami script (`script[data-website-id]`) only after a grant. Otherwise it sets `localStorage['umami.disabled'] = '1'`.
  - With `VITE_UMAMI_REQUIRE_CONSENT=false`, the tracker loads for visitors who were never asked. An explicit denial still keeps it off.
- **`syncTracker while a signed-in account answer is still on its way`** (describe):
  - While the `isAuth` hint cookie is present and no account answer has arrived, a stale guest grant is ignored.
  - In that state `setFaroConsent(false)` is called, and Umami stays off even with `VITE_UMAMI_REQUIRE_CONSENT=false`.
  - Once `setAccountChoice(true)` is pushed, the tracker follows the account.
  - A guest with no `isAuth` cookie applies the cookie answer at once.
- **`trackBrowsing`** (describe): `trackBrowsing(event, data)` forwards to `trackUmamiEvent` only after a grant. It sends nothing before an answer, after a denial or after a withdrawal, and it never replays events from before consent.
- **`isAnalyticsConsentEnabled`** (describe): false when neither Umami (`VITE_UMAMI_WEBSITE_ID`) nor Faro (`VITE_FARO_URL`) is configured. True when either one is.

## Relationships
- The dependency graph lists no neighbors for this file.
- By its imports, it exercises the consent store module and the observability store module (spying on `setFaroConsent` and `trackUmamiEvent`). Neither is a graph neighbor.
- Uses `setCookie`/`deleteCookie` from `@guebbit/js-toolkit`, the same toolkit the store uses for its cookie.
- Uses Pinia (`createPinia`/`setActivePinia`) for store isolation.

## Notes
- jsdom keeps cookies across the whole file, so `beforeEach` clears `analyticsConsent` through `deleteCookie`. It does not assign to `document.cookie` directly.
- The `isAuth` cookie is cleaned up in an `afterEach`.
- Env flags are set with `vi.stubEnv`. The file never calls `vi.unstubAllEnvs`, so cleanup depends on the Vitest config (for example `unstubEnvs`).
- The header comment mentions mocks being "in place", but the file contains no `vi.mock` calls. It only uses spies and env stubs.
>>>>>>> core
