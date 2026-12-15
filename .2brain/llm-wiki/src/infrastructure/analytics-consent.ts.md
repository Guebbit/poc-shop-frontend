---
source: src/infrastructure/analytics-consent.ts
source_sha256: 083935a97442865411612f32e39c592f0db1acab7cbbc17c53d96aa48b09dec5
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:56:09.763398+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/analytics-consent.ts

## Purpose
Holds the visitor's analytics consent (`unknown` / `granted` / `denied`) in a Pinia store, persisted as a first-party cookie via `@guebbit/js-toolkit`'s `getCookie`/`setCookie`, the same approach `session.ts` uses for `rememberMe`. The answer controls whether Umami and Faro analytics trackers load or are silenced, and when the consent banner appears. Signed-in accounts have their own answer, which overrides the guest cookie.

## Key elements
- `AnalyticsConsentChoice`: type `'unknown' | 'granted' | 'denied'`.
- `isAnalyticsConsentEnabled()`: `true` when a Umami config or a Faro config is present. With neither, there is nothing to gate (no banner, footer link, or header).
- `useAnalyticsConsentStore` (Pinia store `analytics-consent`):
  - `choice`: guest answer, initialised from the cookie. Anything other than `granted` or `denied` is read as `unknown`.
  - `effective`: the account's answer when one is set, else `choice`.
  - `effectiveAnswer`: `effective` as `true`, `false`, or `undefined` (never asked).
  - `promptOpen`: `true` when `effective` is `unknown` or the banner was reopened.
  - `grant()` / `deny()`: clear the reopened flag, record the guest choice, then call `syncTracker()`.
  - `reopen()`: shows the banner again so an answered visitor can change their mind.
  - `syncTracker()`: pushes the current answer to the observability store via `setUmamiConsent` and `setFaroConsent`.
  - `trackBrowsing(name, data?)`: sends a Umami event, only when consent is enabled and `effective` is `granted`.
  - `setAccountChoice(value)`: sets the signed-in account's answer. `undefined` clears it, e.g. on sign-out.
- Internal helpers `readStoredChoice` and `writeStoredChoice` handle the cookie. It lasts about six months, has `path: '/'` and `sameSite: 'Lax'`, and is `secure` only over HTTPS.

## Relationships
This file has no graph neighbors: no other file in the dependency graph is linked to it. The imports and references below appear in its source, but none is a tracked neighbor.

## Notes
- While signed in, `grant`/`deny` do not write the guest cookie when `accountChoice` is defined or the session store reports an authenticated session. The profile store persists the answer instead, according to the file's comments.
- While a signed-in account's answer is still pending, `syncTracker` holds Umami back and does not start Faro. A pending state means `accountChoice` is undefined and either the session store holds a session or the `isAuth` hint cookie exists. This stops a stale guest `granted` cookie from starting a tracker for an account that declined.
- Umami loads after `granted`, and also for a visitor never asked where consent is not required. A "no" always silences it. Faro starts only on `granted`.
- `trackBrowsing` drops events before consent is given and does not queue them. After a yes, events wait in the observability store's small queue until the tracker script loads.
- `syncTracker` is called at boot and after logout, as well as on every answer.
