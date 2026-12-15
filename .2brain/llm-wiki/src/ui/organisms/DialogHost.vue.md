---
source: src/ui/organisms/DialogHost.vue
source_sha256: 56291873f1f58731a294e0e962b64a9fa26bf8d2d4139d3fd7dda6ede0244944
context_sha256: 01eb1583b02a90e19a84e5e0e507942224c9092a28a5c1391cf2ed450a08f465
generated_at: 2026-12-14T13:31:07.132262+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/DialogHost.vue

## Purpose
Confirmation dialog host, mounted once by the layout. It reads the dialog store's queue and renders the front entry as a Vuetify `v-dialog` with `role="alertdialog"`. Components that need a confirmation call `useDialogStore().confirm(...)` and never render a dialog themselves. Restyling every confirmation in the app means editing this file.

## Key elements
- **`queue` / `current`**: `queue` is the store's pending questions, oldest first, taken with `storeToRefs`. `current` is `queue.at(0)`, so one dialog shows at a time and the rest wait.
- **`isOpen`**: a writable computed bound to `v-model`. It is open when the queue is non-empty. Setting it to `false` calls `dialogStore.answer(false)`.
- **`fullscreen`**: from `useFullscreenDialog()`. The dialog fills the screen on a phone.
- **`titleId` / `messageId`**: ids from `useId()`. `aria-labelledby` points at the title when `current.title` exists and at the message otherwise. `aria-describedby` always points at the message.
- **Template**:
  - An optional title and the message.
  - An optional `current.link` block: a `RouterLink` that opens in a new tab (`target="_blank"`, `rel="noopener"`) plus a note.
  - A cancel button (`answer(false)`) and a confirm button (`answer(true)`).
  - Button labels fall back to `t('generic.cancel')` and `t('generic.confirm')`.
  - The confirm button uses `current.color ?? 'primary'`.
  - Width is `DIALOG_MAX_WIDTH.form`.
- **`data-test` hooks**: `app-dialog`, `app-dialog-message`, `app-dialog-link`, `app-dialog-link-note`, `app-dialog-cancel` and `app-dialog-confirm`.

## Relationships
- `src/app/layouts/LayoutDefault.vue`: mounts this host once, like the toast stack.
- `src/ui/dialog.ts`: provides `useDialogStore`. The host reads `queue` and calls `answer(boolean)`, which resolves the store's pending promise.
- `src/ui/composables/use-return-focus.ts`: the host calls `useReturnFocus` with a getter for whether the dialog is open, so focus returns to the opening control when the dialog closes.

## Notes
- Cancel, Escape and a scrim click all answer `false`. A dismissed question counts as a declined one, so there is no third state.
- The link block sits outside the element with `messageId`, so the dialog's accessible name and description stay the question itself.
- The `alertdialog` role sits on the Vuetify overlay marked as the dialog, not on the inner card.
- The card renders only `v-if="current"`.
