---
source: src/modules/account/tests/profile-account-consent.spec.ts
source_sha256: c24c88bd13cfc9cfba496760d9e65ac904aaf336bd0d90f50f27b4819caa5f92
context_sha256: da8243f1c431a722e38696c3350487eeac2cfa8dfa3342386d0eda3cef85e8ef
generated_at: 2026-12-19T11:13:46.943811+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-account-consent.spec.ts

## Purpose
Vitest spec verifying that, while a user is signed in, the account's analytics-consent answer is the effective one. Consent buttons write to the account (`PATCH /account`) rather than the guest cookie, and logging out hands the banner back to the cookie. Only the HTTP transport is mocked. The consent, profile, auth and session stores are real.

## Key elements
- `USER`: base account record. Each test adds `analyticsConsent`.
- `responses`: per-test map of canned responses, keyed `METHOD /url`. It is reset in `beforeEach` with `POST /account/login` and `PATCH /account` defaults.
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator`. It looks up `responses[key]` and returns it through `parseOrvalFixture`.
- `patchBodies()`: returns the `data` of every `PATCH` call the mock received, in order.
- `signInHolding(analyticsConsent?)`: sets `GET /account` to an `accountView`, then really logs in via the auth store and calls `fetchProfile(true)`. Passing `undefined` means the account was never asked.
- `beforeEach`: creates a fresh Pinia, clears mocks, stubs the `VITE_UMAMI_WEBSITE_ID` and `VITE_UMAMI_SRC` env vars, and deletes the `analyticsConsent` cookie.
- Test cases, in `describe('the account answer while signed in')`:
  - The banner is hidden when the account has an answer and the cookie is unknown.
  - The banner is shown when neither the account nor the cookie has an answer.
  - Withdrawing (`reopen()` then `deny()`) sends `PATCH {analyticsConsent:false}`, leaves `effective` as `'denied'`, and sets no cookie.
  - Granting for a never-answered account sends `PATCH {analyticsConsent:true}`, closes the prompt, and sets no cookie.
  - After `logout()`, `effective` is `'unknown'` and `promptOpen` is true.
  - A guest `grant()` writes the cookie as `'granted'` and sends no PATCH.

## Relationships
- `src/infrastructure/http/index.ts`: its `orvalMutator` is mocked here, so it is the only mocked layer.
- `src/modules/account/stores/auth.ts`: the real `useAccountAuthStore` supplies `login` and `logout`.
- `src/modules/account/stores/profile.ts`: the real `useAccountProfileStore` supplies `fetchProfile(true)`. Instantiating it is what lets the consent store see the account answer.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time to connect the modules to the core.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` checks each canned response against the schema for its method and URL.
- `tests/support/unit/account-view.ts`: `accountView` builds the `GET /account` fixtures.

## Notes
- The `PATCH` and `GET` writes are asynchronous, so the withdraw and grant tests poll with `vi.waitFor`.
- The guest test only instantiates the profile store and never signs in.
