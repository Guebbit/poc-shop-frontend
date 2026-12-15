---
source: src/modules/account/tests/auth-login-restore.spec.ts
source_sha256: 41794d406e0f182c9c460ba66097f5c3739ebd54a0dadd3ff25b4351eb146f0e
context_sha256: bf6c52d286fb283664d48b9daaf443560e6b570ac11cbb4f2d9b9bd52dde2987
generated_at: 2026-12-14T10:19:04.240921+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/auth-login-restore.spec.ts

## Purpose
Vitest spec for the deletion-grace branch of sign-in. When an account is pending deletion, `login()` resolves with a `deletion-pending` outcome and issues no session. The deletion-restore store holds that offer and, when redeemed, adopts the session. It uses the same transport-mock approach as `auth-login-mfa.spec.ts`.

## Key elements
- `responses` — per-test map keyed by `"METHOD /url"` that supplies canned API responses.
- `vi.mock('@/infrastructure/http')` — replaces `orvalMutator` with a mock that looks up `responses` and passes the result through `parseOrvalFixture`.
- `requestedUrls()` — returns the URLs the mocked transport received, in call order.
- `DELETION_PENDING` — canned login response containing `deletionPending`, `challenge`, `expiresAt` and `purgeAt`.
- `beforeEach` — creates a fresh Pinia, clears mocks, and seeds `responses` for `POST /account/login`, `POST /account/login/restore` and `GET /account`.
- `openOffer(remember)` — logs in and calls `useAccountDeletionRestoreStore().begin(outcome, remember)`, the way `Login.vue` does. It throws if the outcome isn't `deletion-pending`.
- Test `login — the deletion-pending branch`:
  - `login()` resolves with `{ kind: 'deletion-pending', challenge, expiresAt, purgeAt }`.
  - Only `/account/login` is requested.
  - `isAuth` stays `false`.
- Tests in `the deletion-restore store`:
  - `restoreAndSignIn()` requests `/account/login/restore`, stores `restored-jwt` as the credential store's `accessToken`, sets `isAuth` to `true`, and clears `pending`.
  - With remember-me ticked, the restore body is `{ challenge, remember: 'long' }`, checked with `contractRequest`.
  - An OAuth offer (`beginOAuth`) sends no `challenge`, because its claim check is a cookie.
  - With no offer, `restoreAndSignIn()` rejects with `NO_ACTIVE_RESTORE`.
  - If the API rejects the restore (status 401), `pending` is kept and the user is not authenticated.

## Relationships
- `src/infrastructure/http/index.ts` — `orvalMutator` is mocked here, so no real HTTP happens.
- `src/modules/account/stores/auth.ts` — `useAccountAuthStore().login` is the entry point under test.
- `src/modules/account/stores/deletion-restore.ts` — `useAccountDeletionRestoreStore` (`begin`, `beginOAuth`, `restoreAndSignIn`, `pending`) is the main subject.
- `src/modules/account/stores/credential.ts` — `useCredentialStore().accessToken` is read to confirm the restored token was adopted.
- `tests/support/unit/wire-modules.ts` — `wireModulesIntoCore()` runs at import time.
- `tests/support/unit/orval-fixture-schema.ts` — `parseOrvalFixture` validates the mocked responses, and `contractRequest` checks the request body of the remember-me test.
- `tests/support/unit/account-view.ts` — `accountView()` builds the `GET /account` fixture.

## Notes
- In the API-refusal test, `responses['POST /account/login/restore']` is set to a rejected `Promise`. The mock passes it to `parseOrvalFixture`, so how that value is handled depends on that helper, which this file doesn't show.
- `vi.mock` is hoisted above the imports. The mock factory reads `responses` and `parseOrvalFixture` lazily, only when it is called.
