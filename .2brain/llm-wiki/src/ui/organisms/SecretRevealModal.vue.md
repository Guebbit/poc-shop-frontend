---
source: src/ui/organisms/SecretRevealModal.vue
source_sha256: 5907aeb7dd7c0391fb617f01d7bc2da020146e178383db8537e0ba6905f53a4b
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:58:29.777877+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/SecretRevealModal.vue

## Purpose
A blocking dialog that shows a plaintext secret exactly once, for example a webhook subscription secret or a minted API key. It is shared by every module that mints a machine credential. Only the wording differs per caller. It follows the pattern of `src/modules/account/components/TwoFactorBackupCodes.vue`: the visitor can't dismiss it and must tick a confirmation checkbox to continue.

## Key elements
- **Named component block**: a plain `<script>` block that sets `name: 'SecretRevealModal'`. This gives the SFC a stable name for devtools and `<KeepAlive>`, which `<script setup>` can't do itself.
- **Props**:
  - `secret?: string`: the plaintext secret. The dialog is open exactly while it is not `undefined`.
  - `title?: string`: overrides the default title (translation key `generic.secret-reveal-title`).
  - `intro?: string`: overrides the default intro (translation key `generic.secret-reveal-intro`).
- **Emit `done`**: fired when the visitor clicks the Continue button.
- **`confirmedSaved`**: a ref bound to the "I have saved this secret" checkbox. A `watch` on `secret` resets it to `false` whenever the secret changes.
- **Default slot**: extra content the caller wants shown between the secret and the checkbox.
- **Template**:
  - A `DialogShell` that is `persistent`, uses `DIALOG_MAX_WIDTH.wide`, and passes `titleId` to the card title.
  - The secret in a `<code>` block, next to a `CopyButton`.
  - The checkbox.
  - A primary Continue button, disabled until the checkbox is ticked.
- **Test hooks**: `data-test` attributes `secret-reveal`, `secret-reveal-value`, `secret-reveal-confirm-saved` and `secret-reveal-continue`.

## Relationships
The graph lists no neighbors for this file. In the source it:
- Uses the `DialogShell` component, which owns the modal behavior. It receives `model-value`, `persistent` and `max-width`, and exposes `titleId` through its default slot.
- Uses the `DIALOG_MAX_WIDTH` constant for the dialog width.
- Uses the `CopyButton` component to copy the secret. It is given a copy label and a failure key.
- Uses `vue-i18n` for all default text, under the `secret-reveal` keys in the `generic` translation namespace.
- Is intended for callers such as the webhooks and api-keys modules, which supply `secret`, the wording, and a `done` handler.

## Notes
- The component never clears `secret` itself. The parent must unset it in response to `done` to close the dialog.
- The dialog is persistent and the checkbox is the only way out, so a secret can't be dismissed unread.
- Resetting the checkbox when `secret` changes stops a tick left over from an earlier reveal from letting a new secret through.
- `title` and `intro` have generic defaults, but every current caller overrides them because "this secret" means something different for each credential kind.
