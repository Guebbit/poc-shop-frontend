---
source: src/modules/account/tests/profile-guest-consent-sync.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T10:27:57.580924+00:00
=======
generated_at: 2026-12-19T06:16:05.786000+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-guest-consent-sync.spec.ts

## Purpose
<<<<<<< HEAD
Vitest suite for the login-time consent sync. A guest answers the consent banner, then authenticates into an account with no `analyticsConsent` recorded. That choice should be saved once via `PATCH /account`. Only the HTTP transport is mocked. The guest choice goes through the real `useAnalyticsConsentStore`. The setup follows `profile.spec.ts`.

## Key elements
- `NEVER_ASKED_USER`: fixture user with no `analyticsConsent` key. This is the only shape that can trigger a sync.
- `responses`: record of canned responses keyed by `"METHOD /url"`. `beforeEach` resets it, defaulting to `GET /account` (via `accountView`) and `PATCH /account` (returns `analyticsConsent: true`).
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator`. It looks up `responses[key]` and passes it through `parseOrvalFixture` before resolving.
- `patchBodies()`: returns the `data` of every `PATCH` call the mocked `orvalMutator` received, in order. Assertions use it.
- `beforeEach`: creates a fresh Pinia, clears mocks, and calls `deleteCookie('analyticsConsent')` because jsdom keeps cookies across tests in a file.
- Test cases, each driven by `useAccountProfileStore().fetchProfile(true)`:
  - No PATCH when neither `VITE_UMAMI_WEBSITE_ID` nor `VITE_FARO_URL` is configured, even with a granted cookie.
  - No PATCH when the guest never answered (choice stays unknown).
  - No PATCH when the account already has `analyticsConsent: false`.
  - A granted guest choice sends `{ analyticsConsent: true }`.
  - A denied guest choice sends `{ analyticsConsent: false }`.
  - Two consecutive `fetchProfile(true)` calls produce only one PATCH.

## Relationships
- `src/infrastructure/http/index.ts`: its `orvalMutator` is mocked, and every request goes through the mock.
- `src/modules/account/stores/profile.ts`: `useAccountProfileStore` is the unit under test. Its profile fetch triggers the sync.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates the canned responses.
- `tests/support/unit/account-view.ts`: `accountView` builds the `GET /account` fixture.

## Notes
- The guest choice is set through the real `useAnalyticsConsentStore` (from `@/infrastructure/analytics-consent.ts`) via `grant()` or `deny()`, and `deleteCookie` from `@guebbit/js-toolkit` resets the consent cookie.
- Env gating uses `vi.stubEnv` for `VITE_UMAMI_WEBSITE_ID`, `VITE_UMAMI_SRC` and `VITE_FARO_URL`. The file has no explicit `vi.unstubAllEnvs()` call, so stubbed values may persist unless the Vitest config resets them.
- The `PATCH /account` entry sits above a stray comment about the rules `setViewer` fetches. No such fixture is defined in `responses`.
- Tests return promises instead of using `async`/`await`.
=======
Vitest suite for the login-time consent sync. A guest answers the analytics consent banner, then authenticates into an account that has never recorded a preference (`analyticsConsent` absent). That guest choice should be saved once via `PATCH /account`. Only the HTTP transport is mocked, following the pattern in `profile.spec.ts`. The guest choice itself goes through the real `useAnalyticsConsentStore`.

## Key elements
- `NEVER_ASKED_USER`: fixture user with no `analyticsConsent` key, the only shape that can trigger a sync.
- `responses`: per-test map of canned responses, keyed `METHOD /url`.
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator`. It looks up `responses[key]` and returns it through `parseOrvalFixture`.
- `patchBodies()`: returns the `data` of every `PATCH` call the mocked `orvalMutator` received, in order.
- `beforeEach`: sets a fresh Pinia, clears mocks, and deletes the `analyticsConsent` cookie with `deleteCookie` from `@guebbit/js-toolkit`. It resets `responses` to `GET /account` (via `accountView`) and `PATCH /account`.
- Test cases in `describe('the guest-consent sync')`:
  - No PATCH when neither `VITE_UMAMI_WEBSITE_ID` nor `VITE_FARO_URL` is configured, even if the guest granted consent.
  - No PATCH when the guest never answered the banner.
  - No PATCH when the account already has its own `analyticsConsent` (here `false`).
  - A granted guest choice sends `{ analyticsConsent: true }`.
  - A denied guest choice sends `{ analyticsConsent: false }`.
  - Two consecutive `fetchProfile(true)` calls produce exactly one PATCH.

## Relationships
- `src/modules/account/stores/profile.ts`: `useAccountProfileStore().fetchProfile(true)` is the code under test. The sync is triggered through it.
- `src/infrastructure/http/index.ts`: its `orvalMutator` is mocked, so no real network calls are made, and the mock's calls are inspected.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` runs the canned responses through a schema check inside the mock.
- `tests/support/unit/account-view.ts`: `accountView(...)` builds the `GET /account` response.

## Notes
- Environment is controlled with `vi.stubEnv` (`VITE_UMAMI_WEBSITE_ID`, `VITE_UMAMI_SRC`, `VITE_FARO_URL`). The tests do not call `vi.unstubAllEnvs`, and `vi.clearAllMocks` does not reset stubbed env values.
- jsdom keeps cookies for the whole file, so the `beforeEach` cookie reset is what makes the guest choice start as "unknown".
- The real `useAnalyticsConsentStore` (from `@/infrastructure/analytics-consent.ts`) is used unmocked to set the guest choice.
- A stray comment about the rules `setViewer` fetches sits inside the `responses` literal. No such response key is defined there.
>>>>>>> core
