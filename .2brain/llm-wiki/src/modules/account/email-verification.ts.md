---
source: src/modules/account/email-verification.ts
source_sha256: 78fdd5cf08e42a9179b51076d4f8a6cf9a83e1c3e3c4f11d7fa2fb58c9fa972a
context_sha256: 89816779d48e9c9a734aea62e2285b1fd2789c6a370378f29507d174c9580cb5
generated_at: 2026-12-14T10:13:56.726868+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/email-verification.ts

## Purpose
Houses the verification-mail resend logic and the shared handling of the one 429 code that both resend endpoints return. It consists of plain functions with no state, so it is deliberately not a store.

## Key elements
- `emailVerifyResendRetryAfter(error)` — takes the rejected value from a verification-mail send. If it is a 429 carrying `ERROR_CODES.EMAIL_VERIFY_RESEND_TOO_SOON`, it returns the server's cooldown in seconds. Otherwise it returns `undefined`. It delegates to `getRetryAfter` from `src/infrastructure/http/envelope.ts`.
- `resendEmailVerification()` — calls the API's `resendEmailVerification` and resolves to its `resendAfter` value, which is the server's cooldown in seconds.

## Relationships
- **`AppVerificationBanner.vue`** — the shell banner. Its one action is `resendEmailVerification`, which hits `POST /account/email-verification/resend`.
- **`Profile.vue`** — the profile page. It resends through `POST /account/email-change/resend`. That endpoint answers with the same 429 code, so the page uses `emailVerifyResendRetryAfter` to read the cooldown.
- **`index.ts`** — a neighbor in the module graph. The file does not show what it does with this module.

## Notes
- The cooldown is always the server's value, never a client-computed one. A caller that counts down `resendAfter` should not hit the endpoint's 429 inside that window.
- `emailVerifyResendRetryAfter` lives here, beside the first call, because the email-verification and email-change resend endpoints share the single code `EMAIL_VERIFY_RESEND_TOO_SOON`.
- The API function comes from `@api` and the error codes from `@api/error-codes`. This file only wraps them.
