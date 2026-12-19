---
source: src/modules/account/tests/auth-login-restore.spec.ts
generated_at: 2026-12-19T11:11:29.418161+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/auth-login-restore.spec.ts

## Purpose
Vitest spec for the deletion-grace branch of sign-in. When an account is pending deletion, `login()` resolves with a `deletion-pending` outcome and issues no session. The deletion-restore store holds that offer and redeems it, and the session is adopted only then. It uses the same transport mock approach as `auth-login-mfa.spec.ts`.

## Key elements
- `responses`: a per-test map from `METHOD /url` to a canned response. `beforeEach` resets it with a deletion-pending login answer, a `{ token: 'restored-jwt' }` restore answer and an `accountView` for `GET /account`.
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator`. It looks up `responses` by method and URL and validates the result with `parseOrvalFixture`.
- `requestedUrls()`: lists the URLs the mocked transport received, in call order.
- `DELETION_PENDING`: the fixture login payload, with `deletionPending`, `challenge`, `expiresAt` and `purgeAt`.
- `openOffer(remember)`: logs in, requires a `deletion-pending` outcome, then calls `useAccountDeletionRestoreStore().begin(outcome, remember)`. This mirrors what `Login.vue` does.
- Test `login — the deletion-pending branch`: checks that the outcome carries the challenge and dates, that only `/account/login` was requested, and that `isAuth` is false.
- Tests in `the deletion-restore store`:
  - `restoreAndSignIn()` calls `/account/login/restore`, stores the access token `restored-jwt`, sets `isAuth` and clears `pending`.
  - With remember ticked, the request body is `{ challenge: 'restore-claim-check', remember: 'long' }`. The test checks it with `contractRequest(schemas.LoginRestoreBody, …)`.
  - An offer started with `beginOAuth` sends no `challenge`, because its claim check is a cookie.
  - With no offer, `restoreAndSignIn()` rejects with `NO_ACTIVE_RESTORE`.
  - If the API refuses the claim check (401), `pending` is kept and the session stays unauthenticated.

## Relationships
- `src/infrastructure/http/index.ts`: its `orvalMutator` is mocked, and the test inspects its calls.
- `src/modules/account/stores/auth.ts`: `useAccountAuthStore().login` is the entry point under test.
- `src/modules/account/stores/deletion-restore.ts`: `useAccountDeletionRestoreStore` (`begin`, `beginOAuth`, `restoreAndSignIn`, `pending`) is the main subject.
- `src/modules/account/stores/credential.ts`: `useCredentialStore().accessToken` is checked after a restore.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` runs at import time.
- `tests/support/unit/orval-fixture-schema.ts`: supplies `parseOrvalFixture` and `contractRequest`.
- `tests/support/unit/account-view.ts`: `accountView` builds the `GET /account` fixture.

## Notes
- The failure test puts `Promise.reject(...)` into `responses`. The mock wraps it in `Promise.resolve(parseOrvalFixture(...))`, so the rejection depends on how `parseOrvalFixture` handles a promise value.
- Each test starts with a fresh Pinia via `setActivePinia(createPinia())`, plus `vi.clearAllMocks()`.
- Session state (`isAuth`) is read through `useSessionStore` from `@/infrastructure/session.ts`, and request schemas come from `@api/schemas`. Neither is among the file's listed graph neighbors.
