---
source: tests/unit/infrastructure/analytics-consent.spec.ts
source_sha256: cc562b58944c2c0a03af8faf7b6fe861408e0c342161a70df5a125a424827d54
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:43:12.786361+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/analytics-consent.spec.ts

## Purpose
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
