---
source: src/modules/account/components/TwoFactorBackupCodes.vue
source_sha256: c03743f16c1a64639945d2d54650fad6bbf9f7dd817989e4f37ebac3fbc65ce7
context_sha256: 5b989e2819ba2f61199c48f85f478eb04a941af6c55f46f11b9f166246fd4dae
generated_at: 2026-12-14T10:12:26.646439+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/TwoFactorBackupCodes.vue

## Purpose
The one-time backup-codes screen for two-factor enrolment. It is shown once, right after a method is armed on an account that had no backup codes. The codes are never retrievable again, so the screen blocks until the user confirms they saved them. The user can copy the codes or download them as a text file.

## Key elements
- **Named script block**: a plain `<script>` that sets `name: 'TwoFactorBackupCodes'`. This gives devtools and `<KeepAlive>` a stable name, since `<script setup>` cannot declare one.
- **`codes` prop** (`string[]`): the codes to display in the clear.
- **`done` emit**: fired when the user clicks the "continue" button.
- **`confirmedSaved`**: a ref bound to the "I have saved these codes" checkbox. A `watch` on `codes` resets it to `false` whenever a new set of codes arrives.
- **`useLeaveGuard`**: called with `!confirmedSaved` as its condition, `useSessionStore().isAuth` as a second argument, and i18n-translated title, message, confirm and cancel labels. It asks for confirmation before the user leaves the page with unconfirmed codes.
- **`codesText`**: the codes joined with newlines. Copy and download both use it.
- **`copyCodes`**: from `useCopyToClipboard('two-factor.backup-codes-copy-failed')`. It copies the text and toasts the outcome.
- **`downloadCodes`**: builds a `text/plain` `File` named `backup-codes-<hostname>-<YYYY-MM-DD>.txt` and passes it to `saveDownload`. The file is created client-side.
- **Template**: a `v-card` containing the code list, Copy and Download buttons, and the confirmation checkbox. The continue button is `:disabled` until the box is ticked. `data-test` attributes mark the card, list, buttons and checkbox.

## Relationships
- **`ProfileTwoFactor.vue`**: the neighbouring two-factor profile component. The docs describe this screen as shown after a method is armed, so it is presumably the parent that supplies `codes` and handles `done`. The file itself does not show this.
- **`src/modules/account/index.ts`**: the account module's entry point. The file does not show how it is wired in.

## Notes
- The docs say `useAccountTwoFactorStore().confirmed.backupCodes` is only populated on the enrolment call that creates the codes. The component takes `codes` as a prop and does not read the store itself.
- The confirmation checkbox is the only way out. The leave guard covers navigating away while it is unticked.
- The reset-on-new-codes watch prevents a stale tick from a previous enrolment from carrying over.
- All user-facing text uses `two-factor.backup-codes-*` i18n keys.
