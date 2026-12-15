---
source: src/modules/account/tests/auth-signup.spec.ts
source_sha256: a7bf157bd545f5e1d2a3e64f7fdd8501f66d5280d4a19595a0a8943a46dd210a
context_sha256: c2fcc331bfa8494a75d15381d1317ea59140ac24cda05868a015661ac9836fb3
generated_at: 2026-12-14T10:19:29.353913+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/auth-signup.spec.ts

## Purpose
Vitest unit tests for the account auth store's `signup` action and its avatar follow-up (`setAvatarAfterSignup`). They pin the exact HTTP request each produces. `@api` (the generated Orval client) is deliberately not mocked, because the multipart encoding under test lives there. The transport `orvalMutator` is mocked instead, so assertions are about the request that actually goes out.

## Key elements
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a `vi.fn`. It resolves `parseOrvalFixture(method, url, answerOf(config))`.
- **`answerOf(config)`**: returns a contract-shaped response by URL and method:
  - `/config` returns `configAnswer()`.
  - `/account/refresh` returns a token plus abilities.
  - `GET /account` returns `accountView(record)`.
  - Anything else returns the raw account record.
- **`lastRequest()`**: the config of the most recent `orvalMutator` call.
- **`lastAccountPatch()`**: the most recent `PATCH /account` call. Refetches follow the PATCH, so the last call is not necessarily the PATCH.
- **`avatarFormData()`**: the PATCH body, asserted to be `FormData`.
- **`IMAGE()`**: builds a fresh image `File` per call.
- **`CREDENTIALS`**: a fully specified signup payload.
- **Test cases** (`describe('useAccountAuthStore.signup')`):
  - Signup posts JSON, not `FormData`, to `POST /account/signup`. The body is validated against `schemas.SignupBody`.
  - All scalar fields appear in the JSON body.
  - `username` defaults to the email.
  - Caller headers are kept alongside an `Idempotency-Key`, and `signup` resolves with no value.
  - `keyedWriteCases(...)` is a shared case set for signup's keyed write.
  - `setAvatarAfterSignup` sends a multipart `PATCH /account` with an `imageUpload` file.
  - The `onUploadProgress` option is forwarded as the second `orvalMutator` argument.
  - The store `$id` is `'account-auth'`.

## Relationships
- **`src/modules/account/stores/auth.ts`**: the subject under test (`useAccountAuthStore`).
- **`src/infrastructure/http/index.ts`**: its `orvalMutator` is mocked and inspected.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at module load.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` shapes mock responses. `contractRequest` validates request bodies against `@api/schemas`.
- **`tests/support/unit/fixtures-account.ts`**: `anAccount` builds the account record.
- **`tests/support/unit/account-view.ts`**: `accountView` builds the `GET /account` response.
- **`tests/support/unit/config-answer.ts`**: `configAnswer` builds the `/config` response.
- **`tests/support/unit/keyed-write-cases.ts`**: `keyedWriteCases` supplies the shared keyed-write (idempotency) cases.

## Notes
- Signup is JSON-only because the API accepts no file from an unauthenticated user. The avatar is a separate authenticated `PATCH /account` after the token is minted and the profile loaded.
- Each test creates a fresh Pinia and clears mocks in `beforeEach`.
- The `$id` test exists because Pinia, devtools and persistence plugins key on that string, and the other tests reach the store through the composable and would not notice a change.
