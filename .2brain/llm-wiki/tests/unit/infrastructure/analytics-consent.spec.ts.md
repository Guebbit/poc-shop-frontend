---
source: tests/unit/infrastructure/analytics-consent.spec.ts
generated_at: 2026-12-19T12:18:11.491032+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/analytics-consent.spec.ts

## Purpose
Vitest unit spec for the guest analytics consent store (`useAnalyticsConsentStore`) and the build-time flag `isAnalyticsConsentEnabled`, both imported from the `analytics-consent.ts` module in `src/infrastructure/`. It checks the three consent states, the cookie round-trip, the interplay with a signed-in account's answer, and what loads or is sent to Umami and Faro as a result.

## Key elements
- **`cookieJar()`**: helper that parses `document.cookie` into a plain object.
- **Dynamic import of the module under test**: the store and flag are imported with top-level `await import(...)`, after the helper definitions.
- **`spiedObservability()`**: imports `useObservabilityStore` from the observability `store.ts` (under `src/infrastructure/observability/`) and spies on `setFaroConsent`.
- **`trackUmamiEvent()`**: spies on the observability store's `trackUmamiEvent` and stubs it out, so specs can count sends.
- **`describe('useAnalyticsConsentStore')`**:
  - The initial choice is `unknown`.
  - `grant()` and `deny()` write both state and the `analyticsConsent` cookie.
  - A fresh Pinia instance restores the choice from the cookie.
  - An unrecognised cookie value reads as `unknown`.
- **`describe('promptOpen, reopen and the Umami tracker')`**:
  - `promptOpen` is true while unknown. It closes once the visitor answers, and `reopen()` opens it again.
  - `setAccountChoice()` and `effective` give an account answer priority over the cookie. The prompt stays closed while the account holds an answer.
  - `syncTracker()` injects a `script[data-website-id]` tag only when allowed, and otherwise sets `localStorage['umami.disabled']` to `'1'`.
  - With `VITE_UMAMI_REQUIRE_CONSENT=false`, the tracker loads for a visitor who was never asked. It stays off after an explicit denial.
- **`describe('syncTracker while a signed-in account answer is still on its way')`**: with the `isAuth` cookie present, a stale guest grant is not honoured. Faro gets `false`, no Umami script loads, and Umami is held back even when consent is not required. Once `setAccountChoice(true)` is called, the tracker follows the account. A guest (no `isAuth`) applies the cookie answer immediately.
- **`describe('trackBrowsing')`**: events are sent only after a grant. Nothing is sent before an answer, after a denial or after a withdrawal. Events from before consent are not replayed. The call is `trackBrowsing(name, data?)`.
- **`describe('isAnalyticsConsentEnabled')`**: false when neither `VITE_UMAMI_WEBSITE_ID` nor `VITE_FARO_URL` is set. True when either one is set.

## Relationships
No graph neighbors are listed. From its imports, the spec uses `@guebbit/js-toolkit` (`setCookie`, `deleteCookie`), `pinia` and `vitest`. It also exercises the `analytics-consent.ts` module and the observability store, both under `src/infrastructure/`.

## Notes
- jsdom keeps cookies for the whole file, so `beforeEach` clears `analyticsConsent` with the toolkit's `deleteCookie`. This matches production code instead of a raw `document.cookie` assignment.
- Environment values are set with `vi.stubEnv`. The `isAuth` cookie is removed in an `afterEach`.
- The `promptOpen`/tracker and `syncTracker` suites reset `localStorage` and `document.head` in `beforeEach`.
- The `trackBrowsing` suite does not clear `localStorage` or `document.head`.
