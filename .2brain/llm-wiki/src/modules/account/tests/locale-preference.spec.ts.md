---
source: src/modules/account/tests/locale-preference.spec.ts
source_sha256: 4ff0eb437921ede98496b3c72be4d56658435f62004360dda6bae9364d2f7450
context_sha256: 9bbae0a396a74c7e425b17a7461f42830fcaf19775adbea740ae9e9b81946f8e
generated_at: 2026-12-14T10:23:30.227889+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/locale-preference.spec.ts

## Purpose
Unit tests for `persistLocalePreference` (`src/modules/account/locale-preference.ts`), the account's `persistLocale`. The tests pin one guarantee: choosing a language always succeeds, whatever the account endpoint does. This is why `AppLanguageSwitcher` doesn't need to know about sessions.

## Key elements
- `updateAccountMock`: an untyped `vi.fn()` standing in for `updateAccount` from `@api`. It is untyped on purpose, because the generated types reject the per-case fixture shapes. `vi.mock('@api', ...)` replaces the module with it, so only the network boundary is mocked.
- `persistLocalePreference` and `useSessionStore`: dynamically imported after the mocks are set up.
- `signedIn()`: helper that calls `signInForTest()` and then `store.setViewer(...)`. `isAuth` needs both a held session and a viewer.
- `beforeEach`: installs a fresh Pinia and clears mocks. It defaults `updateAccountMock` to resolve with `contractResponse(schemas.UpdateAccountResponse, anAccount())`.
- Test cases:
  - A signed-in visitor causes `updateAccount({ locale: 'it' })` to be called.
  - A guest causes no API call. An anonymous `PATCH /account` would return 401.
  - A session with no viewer (restored but not yet identified) causes no API call.
  - A rejected write still resolves (`toBeUndefined`) rather than rejecting.
  - The happy path also resolves with nothing (`toBeUndefined`). The switcher fires the call without awaiting it, so a rejection would become an unhandled rejection.

## Relationships
- `tests/support/unit/fake-session.ts`: provides `signInForTest()`, which holds a test session credential in the real session store.
- `tests/support/unit/fixtures-account.ts`: provides `anAccount()`, the account fixture used in the default mock response.
- `tests/support/unit/orval-fixture-schema.ts`: provides `contractResponse()`, which builds the default mock response from a schema and a fixture.

## Notes
- The session store is deliberately real, not stubbed. Stubbing it would test the stub.
- The imports of the code under test and of the session store come after `vi.mock` through top-level `await import(...)`.
