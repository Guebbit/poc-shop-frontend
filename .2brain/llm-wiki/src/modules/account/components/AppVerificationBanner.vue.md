---
source: src/modules/account/components/AppVerificationBanner.vue
source_sha256: 237895b66c76c50315e254d8d60eaa129e2157b6497691331f90e0bce56ad79d
context_sha256: 267a39c2d8ec6b12709f767e6166240a69b9ea6e9bd923cc7cde75251f1e8504
generated_at: 2026-12-14T10:08:17.801952+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/AppVerificationBanner.vue

## Purpose
A shell-level warning banner asking signed-in visitors with an unverified email to confirm it. It is mounted so it shows on every page, because checkout rejects unverified addresses (`EMAIL_NOT_VERIFIED`) and warning users only at checkout is too late. Its one action is re-sending the verification email.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'AppVerificationBanner'`, which gives the SFC a stable name for devtools and `<KeepAlive>`. It is needed because `<script setup>` cannot declare a name.
- **`viewer`**: taken from `useSessionStore()` via `storeToRefs`. The banner renders only when `viewer && !viewer.verified`.
- **`cooldown`** (`ref<number>`): seconds left before the resend button is enabled. `0` means the button can be pressed.
- **`ticker`**: the `setInterval` handle that counts `cooldown` down each second. It is cleared when `cooldown` reaches 0 and in `onUnmounted`.
- **`startCooldown(seconds)`**: does nothing if `seconds <= 0`. Otherwise it sets `cooldown`, clears any existing interval and starts a new countdown.
- **`handleResendVerification()`**: calls `resendEmailVerification()`.
  - On success it starts the cooldown from the returned `resendAfter` and shows the `verification-banner.sent` toast.
  - On failure it starts the cooldown from `emailVerifyResendRetryAfter(error) ?? 0` and shows the error via `notifyErrorMessages(addMessage, error)`.
- **Template**: a `v-alert` (warning, tonal, compact) with a `v-btn` in the `#append` slot. The button is disabled while `cooldown > 0` and shows either `verification-banner.button-resend-wait` (with `seconds`) or `verification-banner.button-resend`. Test hooks are `data-test="verify-banner"` and `data-test="verify-resend"`.

## Relationships
- `src/modules/account/email-verification.ts`: supplies `resendEmailVerification` and `emailVerifyResendRetryAfter`, the API call and the retry-after extraction.
- `src/modules/account/tests/verification-banner.spec.ts`: the test for this component, which presumably relies on the `data-test` attributes.
- `src/modules/account/index.ts` and `src/infrastructure/utils/logger.ts` are graph neighbors, but this file does not import them directly.
- It also uses the session store, the error-notification helper `notifyErrorMessages`, `useNotificationsStore` from `@guebbit/vue-toolkit`, and `vue-i18n`.

## Notes
- The cooldown always comes from the server (the success response or the error). The client never picks its own value, because the endpoint returns 429 inside its window.
- The first click can land inside the server's cooldown, since signup already sent the first link. The `catch` path handles this by counting down the server's number.
- The success toast mentions the 409 for an already verified account, but that case is handled only by the generic error toast.
- The banner uses `viewer` from the session store, the shell's lightweight projection of the user. The account module's full record is not used here, because only the profile page fetches it.
- Clearing the interval on unmount matters because the banner outlives individual pages.
