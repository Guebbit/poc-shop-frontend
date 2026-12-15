---
source: src/modules/account/components/ProfileTwoFactor.vue
source_sha256: 1f7ff188090c8db51f6f526a340d432d0274e5ac3ed5e583944bf234de5da80a
context_sha256: 46636e1eb856ff60a8f5809af7e401476f780d9a65d33752cf784e6aec3eeb96
generated_at: 2026-12-14T10:11:42.677010+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/ProfileTwoFactor.vue

## Purpose
The account's two-factor authentication panel. It lists armed 2FA methods (each removable; an armed one also replaceable), shows methods that could still be added, and shows the backup-codes count. Every mutation requires a code from an existing factor, collected through one shared code-prompt dialog, on top of the fresh-auth the route already demands (handled by `ReauthDialog.vue` before these calls are reached).

## Key elements
- **Named `<script>` block**: sets `name: 'ProfileTwoFactor'` for devtools and `<KeepAlive>`, since `<script setup>` can't declare a name.
- **`twoFactor` / `status`, `mutatingWithCode`, `sendingCode`, `secondsUntilResend`**: the `useAccountTwoFactorStore()` instance and its `storeToRefs` slice. `fetchStatus` runs on mount.
- **`enrolling`**: the method currently open in `TwoFactorEnroll.vue`, or `undefined` when closed.
- **`pendingSetup`**: a `TwoFactorSetup` obtained by the code prompt and handed to the enroll dialog so it doesn't start a second setup. It is `undefined` for the account's first factor, which the dialog starts itself.
- **`revealedBackupCodes`**: one-time backup codes to reveal, from a first-factor confirm or a regenerate. They are held in the component rather than the store, so a secret is never parked in a store.
- **`openEnroll(method)`**: starts enrollment.
  - With no armed method, it opens the dialog directly.
  - With a different method armed, it opens the code prompt.
  - For an already-armed method (a replace), it asks for confirmation first, then opens the code prompt. Whether it is a replace is read from `status`, not passed as a flag.
- **`handleEnrollClose(backupCodes?)`**: closes enrollment and reveals backup codes if the event carried any.
- **`handleBackupCodesDone()`**: dismisses the reveal and calls `twoFactor.clearSetup()` to drop any leftover resend cooldown.
- **`CodePromptRequest`**: union of `remove`, `disable`, `regenerate` and `enroll` requests. It says which action `submitCode` performs.
- **`codePrompt` / `codeInput`**: the pending prompt request and the typed code. Both are reset in `startCodePrompt`.
- **`openCodePrompt`**: shows an error-coloured confirm dialog, then opens the code prompt on accept.
- **`handleRemove`, `handleDisableAll`, `handleRegenerate`**: confirm, then open the code prompt. `handleRemove` uses different copy for the last factor, where removal also discards backup codes.
- **`runCodePromptMutation`**: dispatches to `removeMethod`, `disableAll`, `setupMethod` or `regenerateBackupCodes`. It returns a toast message, or `undefined` for enroll and regenerate, whose resulting screen is the feedback.
- **`submitCode`**: runs the mutation. On success it toasts if there is a message and closes the prompt. On failure it reports the error via `useBlockingError` and the dialog stays open.
- **`deliveredMethod`**: the first armed method whose server-provided `delivers` flag is set, or `undefined` while `factorsOff` is set. It serves accounts whose only factor is delivered.
- **`sendProofCode`**: mails a code for the open prompt. It does nothing without a `deliveredMethod`, and a refusal stays in the prompt. The rest of its body is not visible here.
- **Composables used**: `useFullscreenDialog` (full-screen dialog on phones), `useTouchFriendlySize` (44 px buttons below `sm`), `useReturnFocus` (applied to the enroll, backup-codes and code-prompt dialogs), `useMethodLabel`, `useBlockingError`.

## Relationships
- **`src/modules/account/stores/two-factor.ts`**: source of status and the mutating actions (`fetchStatus`, `removeMethod`, `disableAll`, `setupMethod`, `regenerateBackupCodes`, `clearSetup`).
- **`src/modules/account/components/TwoFactorEnroll.vue`**: child component for the enrollment dialog. It is driven by `enrolling` and `pendingSetup`, and its `close` event, which may carry backup codes, goes to `handleEnrollClose`.
- **`src/modules/account/components/TwoFactorBackupCodes.vue`**: child component that reveals the one-time codes held in `revealedBackupCodes`.
- **`src/modules/account/composables/use-method-label.ts`**: supplies `methodLabel` for confirmation and toast copy.
- **`src/infrastructure/utils/logger.ts`**: a graph neighbor, but no use of it is visible in the shown portion of the file.
- **`src/modules/account/views/Profile.vue`**, **`src/modules/account/index.ts`**: sit alongside it in the account module graph. The shown portion doesn't reveal how they use this component.
- **`src/modules/account/tests/two-factor-view.spec.ts`**: the related spec.
- **Shared infrastructure**: `useDialogStore` for confirmations, `useNotificationsStore` from `@guebbit/vue-toolkit` for toasts, `notifyErrorMessages` for confirm-dialog failures, and `InlineErrorAlert`.

## Notes
- Failures in the code prompt block the dialog in place instead of toasting, and the dialog never closes on failure.
- Backup codes live in component state by design; see the comment tying this to the `api-keys` and `webhooks` one-time-secret idiom.
- Enrolling while another factor is armed starts the setup inside the code prompt, not in the enroll dialog, so a wrong code can be retried without losing the prompt.
- Replacing an armed method keeps the old one armed until the new one is confirmed.
