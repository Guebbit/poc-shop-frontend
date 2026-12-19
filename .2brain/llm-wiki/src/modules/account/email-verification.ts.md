---
source: src/modules/account/email-verification.ts
source_sha256: 78fdd5cf08e42a9179b51076d4f8a6cf9a83e1c3e3c4f11d7fa2fb58c9fa972a
context_sha256: 89816779d48e9c9a734aea62e2285b1fd2789c6a370378f29507d174c9580cb5
<<<<<<< HEAD
generated_at: 2026-12-14T10:13:56.726868+00:00
=======
generated_at: 2026-12-19T06:11:58.795483+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/email-verification.ts

## Purpose
<<<<<<< HEAD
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
=======
Small set of stateless functions for resending the address-verification email and interpreting the server's "resend too soon" (429) rejection. Both verification-mail resend endpoints answer with the same error code, so the shared parser lives here. The module doc states nothing here holds state, so nothing here is a store.

## Key elements
- `emailVerifyResendRetryAfter(error)` — Takes a rejected value from a verification-mail send. Returns the server's cooldown in seconds if the error carries `ERROR_CODES.EMAIL_VERIFY_RESEND_TOO_SOON`, or `undefined` for any other rejection. It delegates to `getRetryAfter`.
- `resendEmailVerification()` — Calls the API's `resendEmailVerification` (`@api`) and resolves to its `resendAfter` value, the server-provided cooldown in seconds. It is the shell banner's one action.

## Relationships
- `src/modules/account/components/AppVerificationBanner.vue` — The banner is the consumer of `resendEmailVerification` (`POST /account/email-verification/resend`).
- `src/modules/account/views/Profile.vue` — The profile page uses the `POST /account/email-change/resend` endpoint, which answers the same 429 code. That is why `emailVerifyResendRetryAfter` is shared.
- `src/modules/account/index.ts` — Module entry point in the same directory.
- Also depends on `@api` (the resend call), `@api/error-codes` (`ERROR_CODES`), and `getRetryAfter` from the HTTP envelope helper.

## Notes
- The cooldown is always the server's number, never a client-side one. A caller that counts down from the returned value should never hit the 429 inside that window.
- `emailVerifyResendRetryAfter` is not specific to the banner. Despite living beside `resendEmailVerification`, it also covers the email-change resend.
>>>>>>> core
