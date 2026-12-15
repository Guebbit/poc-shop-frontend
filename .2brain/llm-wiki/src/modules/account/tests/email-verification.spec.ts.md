---
source: src/modules/account/tests/email-verification.spec.ts
generated_at: 2026-12-14T10:22:32.458605+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/email-verification.spec.ts

## Purpose
Vitest unit tests for `src/modules/account/email-verification.ts`. They check that the resend call returns the server's own cooldown, and that the shared 429 code is interpreted as seconds to wait. Only `@api` is mocked.

## Key elements
- `resendEmailVerificationMock`: a deliberately untyped `vi.fn()`. Its return shapes vary by test and the generated types would reject them.
- `vi.mock('@api', ...)`: replaces `@api` with a `resendEmailVerification` that delegates to the mock above.
- Dynamic `await import('../email-verification.ts')`: loads `resendEmailVerification` and `emailVerifyResendRetryAfter` from `src/modules/account/email-verification.ts` after the mock is registered.
- `beforeEach`: calls `vi.clearAllMocks()`.
- Test `resendEmailVerification`: the mock resolves to a contract fixture with `resendAfter: 60`, and the function must resolve to `60`.
- Test `emailVerifyResendRetryAfter`: given `new Error('offline')`, a rejection that is not the resend cooldown, it must return `undefined`.

## Relationships
- `tests/support/unit/orval-fixture-schema.ts`: supplies `contractResponse`, which the test uses to build the mocked response from the schema it is given.

## Notes
- The module under test must be imported dynamically, after `vi.mock`, so it picks up the mocked `@api`.
- The `no-unsafe-return` ESLint rule is disabled on the mock factory line on purpose.
- The file covers only the success path and the non-cooldown rejection. The 429 retry-after parsing path is not tested here.
