---
source: src/ui/organisms/SecretRevealModal.vue
generated_at: 2026-12-14T13:32:16.499512+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/SecretRevealModal.vue

## Purpose
A blocking dialog that shows a plaintext secret exactly once, so the user can copy and save it before continuing. Any module that mints a machine credential can use it, for example webhook subscription secrets or API keys. Only the wording differs between callers. It is modeled on `src/modules/account/components/TwoFactorBackupCodes.vue`.

## Key elements
- **Named script block**: a plain `<script>` that sets `name: 'SecretRevealModal'`. This gives the component a stable name for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **Props**:
  - `secret?: string`: the plaintext secret. The dialog is open exactly while it is not `undefined`.
  - `title?: string`: overrides the default title, `generic.secret-reveal-title`.
  - `intro?: string`: overrides the default intro paragraph, `generic.secret-reveal-intro`.
- **Emit `done`**: fires when the user clicks Continue.
- **`confirmedSaved` ref**: backs the "I have saved this secret" checkbox. A `watch` on `secret` resets it to `false` whenever the secret changes.
- **Default slot**: extra content the caller shows between the secret and the checkbox.
- **Template**:
  - A `DialogShell` that is `persistent`, uses `DIALOG_MAX_WIDTH.wide`, and passes `titleId` to the card title.
  - The secret in a `<code>` block with a `CopyButton`.
  - The confirmation checkbox.
  - A primary Continue button that is disabled until the checkbox is ticked.
- **Test hooks** (`data-test`): `secret-reveal`, `secret-reveal-value`, `secret-reveal-confirm-saved`, `secret-reveal-continue`.

## Relationships
The dependency graph lists no neighbors for this file. From the source alone, it imports `DialogShell`, `DIALOG_MAX_WIDTH`, `CopyButton`, and `vue-i18n`, and its comments name the webhooks and api-keys modules as callers.
- `DialogShell`: the modal wrapper. This component owns it and drives `model-value` from `secret`.
- `DIALOG_MAX_WIDTH`: supplies the `wide` width.
- `CopyButton`: copies `secret ?? ''`. It uses the label `generic.secret-reveal-button-copy` and the failure key `generic.secret-reveal-copy-failed`.
- `vue-i18n`: all default text comes from `generic.secret-reveal-*` keys.

## Notes
- The component never closes itself. The caller must clear `secret` after handling `done`.
- The dialog is persistent. The checkbox followed by Continue is the only way out.
- The tick is reset on each new `secret` value, so a leftover tick can't carry over to the next reveal.
- `title` and `intro` have generic defaults, but the source says every current caller passes its own.
