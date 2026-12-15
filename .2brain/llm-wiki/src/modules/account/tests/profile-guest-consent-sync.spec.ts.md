---
source: src/modules/account/tests/profile-guest-consent-sync.spec.ts
generated_at: 2026-12-14T10:27:57.580924+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-guest-consent-sync.spec.ts

## Purpose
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
