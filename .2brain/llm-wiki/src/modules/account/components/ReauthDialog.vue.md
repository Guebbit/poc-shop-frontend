---
source: src/modules/account/components/ReauthDialog.vue
source_sha256: 39b1c2358499a459d583dbce8bf5836c30570a63f5f6a0c5b0d675b611fdd146
context_sha256: b79f29a7998cc1d3cc0334df1fc1e66f0e378c5a466f20ba800bf0d68220c804
generated_at: 2026-12-14T10:12:04.159847+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/ReauthDialog.vue

## Purpose
Step-up re-authentication dialog, mounted once by `LayoutDefault.vue` beside `<DialogHost />`. It asks the server which method this account can use, then shows either a password field or, for a passwordless account, a "send code" button plus a field for the mailed code. When the server's challenge demands a second factor (`details.methods` includes `otp`), an extra field is shown and its code is sent in the same call. On submit it calls `useReauthStore().reauth()` itself. A wrong answer keeps the dialog open for another try.

## Key elements
- **`reauthDialog`** (`useReauthPromptStore`): the prompt queue the dialog renders. Its `isOpen`, `requiredMethods`, `resolveStepUp()` and `rejectStepUp()` drive the dialog.
- **`otpRequired`**: true when `requiredMethods` includes `'otp'`. This comes from the server's 401, not from the profile.
- **`methods` / `method` / `noMethod`**: the server's ordered method list, the first entry (the one shown), and a dead-end flag for when the list is empty.
- **`loadMethods()`**: calls `reauthMethods()`, stores the list, and focuses the password field if the first method is `password`. On failure it shows the error inline.
- **`proof`**: computed `ReauthRequest`. It is `undefined` until the active field is filled, and `undefined` while `otp` is empty if one is required. Otherwise it is `{method:'password'|'email', …, otp?}`.
- **`submit()`**:
  - Calls `reauth(proof)` and then `resolveStepUp()`.
  - On failure the dialog stays open and the answer fields are cleared.
  - If the viewer id changed during the call, the failure is ignored.
  - A 422 gets a fixed wrong-password or wrong-code message, but only when no second factor is involved. Otherwise the server's own message is used.
  - An `isTwoFactorOff` error switches to backup-code mode.
  - A rate-limit error with a second factor blocks submit via `blockFor(submitBlocked, …)`.
- **`isOpen`**: writable computed. Closing by any route other than success (Escape, scrim, cancel) calls `rejectStepUp(new Error('REAUTH_CANCELED'))`.
- **Cooldown** (`cooldown`, `startCooldown`, `ticker`): a countdown for the "send code" resend delay. It is cleared on reopen and on unmount.
- **Email-code blocking** (`emailCodeBlocked`, `submitBlocked`, `blockFor`, `blockTimers`): flags held for the server's `retryAfter` seconds, or 60 if absent. They are not a ticking number, so nothing announces each second.
- **Second-factor helpers**:
  - `useBackupCode` switches the field between app code and backup code.
  - `deliveredMethod` is the armed method whose server flag `delivers` is true, and is `undefined` when `factorsOff`.
  - `twoFactorStatus` and `emailCodeCooldown` come from the 2FA store.
- **Field refs** (`passwordField`, `codeField`, `otpField`) and state refs (`password`, `code`, `otp`, `sent`, `errorMessage`): focus targets and the form state.
- **Open watcher**: on open (and immediately on mount) it resets all form state, timers and flags. It fetches 2FA status if `otpRequired`, with failures toasted via `useAmbientError`. It then calls `loadMethods()`.

## Relationships
- **`src/modules/account/stores/reauth.ts`**: supplies `useReauthStore` (`reauth()`, `reauthing`), `reauthMethods`, `sendReauthCode` and `reauthSendRetryAfter`. This is the only place the proof is actually verified.
- **`src/modules/account/stores/two-factor.ts`**: `useAccountTwoFactorStore` provides `status`, `secondsUntilResend` and `fetchStatus()`. They decide whether an "Email me a code" button is offered.
- **`src/modules/account/two-factor-off.ts`**: `isTwoFactorOff(error)` detects the server's "off" answer and flips the dialog to backup-code entry.
- **`src/infrastructure/utils/logger.ts`** and **`src/modules/account/index.ts`**: listed as graph neighbors, but no interaction is visible in the shown portion of the file.
- **Tests**: `src/modules/account/tests/reauth-dialog.spec.ts`, `src/modules/account/tests/reauth-dialog-error-message.spec.ts` and `src/modules/account/tests/reauth-dialog-viewer-change.spec.ts` cover this component.

## Notes
- Focus is set programmatically with `nextTick` and `.focus()`, not the HTML `autofocus` attribute, because a11y lint forbids it.
- Closing the dialog without success rejects every parked request, because a request that already needs a fresh session has no "try later".
- A failed submit clears `password`, `code` and `otp`. A viewer change skips the clearing so the new person's typing is not wiped.
- Whether an emailed code is offered is decided by the server's `delivers` flag, never by checking the method name.
- Further documentation is referenced at `docs/modules/account.md`.
