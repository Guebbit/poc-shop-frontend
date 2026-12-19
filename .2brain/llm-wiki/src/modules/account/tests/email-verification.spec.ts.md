---
source: src/modules/account/tests/email-verification.spec.ts
generated_at: 2026-12-19T11:12:36.172221+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/email-verification.spec.ts

## Purpose
Vitest unit tests for `src/modules/account/email-verification.ts`. They check that the resend call returns the server's own cooldown, and that the shared 429 code is read as seconds to wait. Only `@api` is mocked.

## Key elements
- `resendEmailVerificationMock`: a deliberately untyped `vi.fn()`. It returns case-by-case fixture shapes that the generated types would reject.
- `vi.mock('@api', ...)`: replaces the `resendEmailVerification` export with a wrapper that calls the mock.
- Dynamic `await import('../email-verification.ts')`: loads `resendEmailVerification` and `emailVerifyResendRetryAfter` from `src/modules/account/email-verification.ts` after the mock is registered.
- `beforeEach`: calls `vi.clearAllMocks()`.
- `describe('resendEmailVerification')`: mocks a `ResendEmailVerificationResponse` of `{ resendAfter: 60 }` and expects the function to resolve with `60`.
- `describe('emailVerifyResendRetryAfter')`: expects `undefined` for a plain `Error('offline')`, which is not the resend cooldown.

## Relationships
- `tests/support/unit/orval-fixture-schema.ts`: supplies `contractResponse`. The test calls it with a response schema and a payload to build the mocked API response.

## Notes
- The module under test must be imported dynamically, after `vi.mock`, so the mock is in place when it loads.
- The file has an ESLint disable for `no-unsafe-return` on the mock wrapper, because the mock is untyped on purpose.
- Coverage is thin. It has one success case and one non-cooldown rejection case. It has no case where `emailVerifyResendRetryAfter` returns seconds from a 429.
