---
source: src/modules/account/email-verification.ts
source_sha256: 78fdd5cf08e42a9179b51076d4f8a6cf9a83e1c3e3c4f11d7fa2fb58c9fa972a
context_sha256: 89816779d48e9c9a734aea62e2285b1fd2789c6a370378f29507d174c9580cb5
generated_at: 2026-12-19T11:09:24.820361+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/email-verification.ts

## Purpose
Holds the account module's verification-mail resend logic. It has a thin wrapper around the resend API call. It also has a helper that reads the server's cooldown from the 429 that both resend endpoints return. The functions are plain and hold no state, so the file is not a store.

## Key elements
- `resendEmailVerification()` calls the API's `resendEmailVerification` and resolves to the `resendAfter` value, which is the server's cooldown in seconds. A caller that counts this down never sees the endpoint's 429 during the cooldown. The number comes from the server, not the client.
- `emailVerifyResendRetryAfter(error)` returns the server's cooldown in seconds from a verification-mail 429, or `undefined` if the rejection was something else. It delegates to `getRetryAfter(error, ERROR_CODES.EMAIL_VERIFY_RESEND_TOO_SOON)`.

## Relationships
- **`src/modules/account/components/AppVerificationBanner.vue`**: The shell banner's one action is resending the verification email. The banner is the consumer of `resendEmailVerification` (`POST /account/email-verification/resend`).
- **`src/modules/account/views/Profile.vue`**: The profile page uses the email-change resend (`POST /account/email-change/resend`), which answers the same 429 code. It is the other consumer of `emailVerifyResendRetryAfter`.
- **`src/modules/account/index.ts`**: Neighbor in the module's dependency graph. The file doesn't show how or whether it is re-exported there.
- **Imports**: `@api` (`resendEmailVerification`), `@api/error-codes` (`ERROR_CODES`) and `getRetryAfter` from the HTTP envelope helper.

## Notes
- Both resend endpoints use the single error code `EMAIL_VERIFY_RESEND_TOO_SOON`. The retry-after helper sits beside the first call, which is the banner's, even though the profile page's email-change resend also uses it.
- The helper takes `unknown`, so it can be passed whatever a send threw.
