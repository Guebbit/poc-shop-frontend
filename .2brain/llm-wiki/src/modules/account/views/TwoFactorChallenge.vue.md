---
source: src/modules/account/views/TwoFactorChallenge.vue
source_sha256: 61181f4dee23034d1da202829d9a1135ae2c1f3c6a908ea62215de972ff3d549
context_sha256: 110fd2fe6d93f618aba190c8c6bd173bfa0c4404179b446581c4c49eb17b5e0d
generated_at: 2026-12-14T10:37:32.981364+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/TwoFactorChallenge.vue

## Purpose
The second step of the login flow. It lets a visitor submit a one-time code (or a backup code) against the two-factor challenge that `Login.vue` opened. The route is public because the challenge token is the credential, not a session. If no challenge exists on mount (reload, bookmarked URL), the page redirects to `Login`.

## Key elements
- **Component name block**: a separate `<script>` block sets `name: 'TwoFactorChallengePage'`, since `<script setup>` cannot declare a name.
- **Store state** (`challenge`, `delivery`, `secondsUntilResend`, `loading`): read via `storeToRefs` from `useAccountTwoFactorStore`. The store's actions are called directly.
- **`selectedMethod` / `activeMethod`**: the selected method is set on mount to the challenge's `defaultMethod`, falling back to the first method. `activeMethod` is that entry looked up in `challenge.methods`. A `v-select` is shown only when more than one method exists.
- **`secondsUntilChallengeExpires` / `challengeExpiryAnnouncement`**: a countdown on the challenge's `expiresAt`. A screen-reader announcement is produced only at 60, 30 and 10 seconds and on expiry, not on every tick.
- **`usingBackupCode`**: a UI mode flag. It is set to true when the server's "off" answer is detected via `isTwoFactorOff`.
- **`handleSend`**: calls `twoFactor.sendLoginCode` for the selected method. Success shows a toast; failure is shown in `sendError` (a `useBlockingError` instance). The send button is shown only when `activeMethod.delivers` is true. It is disabled during the resend cooldown and shows the remaining seconds.
- **`handleSubmit`**: calls `twoFactor.submitLoginCode(code)`.
  - An outcome of `'deletion-pending'` pushes to the `AccountRestoreChallenge` route.
  - Any other outcome calls `redirectAfterLogin()`.
  - Errors go to `submitError` (a second `useBlockingError` instance), not to a field error.
- **Lockout state** (`lockedOut`, `lockKind`, `lockMinutes`, `lockedMessage`, `lockedAlert`): handles a 429 on submit.
  - `lockKind` is `'budget'` when the rate-limit policy is `mfa-challenge`, otherwise `'lock'`.
  - Minutes are `Math.ceil(wait / 60)`.
  - The challenge is cleared.
  - After `nextTick`, focus moves to the alert wrapper.
  - The page then shows a message and a link back to `Login`.
- **Template**: renders only when `challenge || lockedOut`. It uses Vuetify (`v-card`, `v-select`, `v-btn`, `v-text-field`) and `InlineErrorAlert`. It has `data-test` hooks such as `two-factor-challenge-send`, `two-factor-challenge-locked-out` and `two-factor-challenge-back-to-login`.

## Relationships
- **`src/modules/account/stores/two-factor.ts`**: provides the challenge state and the `sendLoginCode`, `submitLoginCode` and `clearChallenge` actions.
- **`src/modules/account/composables/use-countdown.ts`**: supplies `useExpiryCountdown` and `useCountdownAnnouncement`.
- **`src/modules/account/composables/use-method-label.ts`**: supplies `methodLabel` for the method select.
- **`src/modules/account/composables/use-post-login-redirect.ts`**: supplies `redirectAfterLogin`.
- **`src/modules/account/two-factor-off.ts`**: supplies `isTwoFactorOff` for the backup-code switch.
- **`src/modules/account/views/Login.vue`**: opens the challenge this page answers, and is the redirect and "back" target.
- **`src/infrastructure/utils/logger.ts`**: a graph neighbor, but no use of it is visible in the shown portion of the file.
- **`src/modules/account/tests/two-factor-challenge-view.spec.ts`**: the view's test spec.
- The remaining neighbors are not referenced in the visible portion of this file.
- Also imported: `useBlockingError`, `isRateLimited`, the rate-limit helpers from the HTTP envelope module, `InlineErrorAlert`, `routerLinkI18n`, and the notifications store from `@guebbit/vue-toolkit`.

## Notes
- `onUnmounted(twoFactor.clearChallenge)` ensures a spent or abandoned challenge does not survive to the next visit.
- A 429 is treated as terminal for the challenge whichever limiter raised it. The lock message deliberately has no ticking countdown, because a number that changes every second is not announced by screen readers.
- The challenge countdown tracks the challenge's expiry, not the shorter expiry of a delivered code.
- Navigation promises use `void` with ESLint disables, because vue-router reports failed navigations through `router.onError`.
