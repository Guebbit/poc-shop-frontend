---
source: src/modules/account/tests/profile-account-consent.spec.ts
generated_at: 2026-12-14T10:26:42.249358+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-account-consent.spec.ts

## Purpose
Vitest spec verifying that, while a user is signed in, the account's `analyticsConsent` value is the effective analytics answer. The consent buttons write to the account (`PATCH /account`) instead of the guest cookie, and logging out hands the banner back to the cookie. Only the HTTP transport is mocked; the consent, profile, auth and session stores are real.

## Key elements
- `USER`: base account record (`u1`, `ada`, customer); `analyticsConsent` is added per test.
- `responses`: per-test map of canned responses keyed by `METHOD /url`.
- `vi.mock('@/infrastructure/http', ...)`: replaces `orvalMutator` with a mock that looks up `responses[key]` and returns it through `parseOrvalFixture`.
- `patchBodies()`: returns the `data` of every `PATCH` call the mocked `orvalMutator` received, in order.
- `signInHolding(analyticsConsent?)`: sets `GET /account` to an `accountView` with the given consent, performs a real `login`, then `fetchProfile(true)`. `undefined` means the account was never asked.
- `beforeEach`: fresh Pinia, cleared mocks, stubs `VITE_UMAMI_WEBSITE_ID` and `VITE_UMAMI_SRC`, deletes the `analyticsConsent` cookie, and seeds default `POST /account/login` and `PATCH /account` responses.
- Test cases (`describe('the account answer while signed in')`):
  - The banner is hidden when the account holds an answer and the cookie is unknown.
  - The banner is shown when neither the account nor the cookie holds an answer.
  - `deny()` withdraws through `PATCH /account` with `{ analyticsConsent: false }`, and no cookie is set.
  - `grant()` for a never-answered account patches `{ analyticsConsent: true }`, and no cookie is set.
  - After `logout()`, `effective` is `'unknown'` and `promptOpen` is `true`.
  - A guest `grant()` writes the `analyticsConsent` cookie as `'granted'` and sends no PATCH.

## Relationships
- `src/infrastructure/http/index.ts`: its `orvalMutator` is the only mocked module, and the tests assert on its calls.
- `src/modules/account/stores/auth.ts`: `useAccountAuthStore` supplies the real `login` and `logout`.
- `src/modules/account/stores/profile.ts`: `useAccountProfileStore` supplies the real `fetchProfile`. It is instantiated before the consent store is used, so the stores are wired together.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time to hook modules into core.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` parses the canned responses for the transport mock.
- `tests/support/unit/account-view.ts`: `accountView` builds the `GET /account` fixture.

## Notes
- `responses` must be set before each action. Responses are keyed by exact `METHOD /url`, and the mock does not guard against missing keys.
- Several tests change `responses['GET /account']` after sign-in and then use `vi.waitFor`. The consent action's `PATCH` is asynchronous, so the assertions poll.
- Cookie state is reset with `deleteCookie` in `beforeEach`.
- The store under test, `useAnalyticsConsentStore`, is imported from `@/infrastructure/analytics-consent.ts`, and cookie helpers come from `@guebbit/js-toolkit`.
