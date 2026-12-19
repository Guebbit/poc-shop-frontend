---
source: src/ui/organisms/DialogHost.vue
source_sha256: 56291873f1f58731a294e0e962b64a9fa26bf8d2d4139d3fd7dda6ede0244944
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:57:55.570596+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/DialogHost.vue

## Purpose
Confirmation dialog host, mounted once by the layout. It renders the front entry of the dialog store's queue as a Vuetify `alertdialog`, one question at a time. Components that need a confirmation call `useDialogStore().confirm(...)` and never render a dialog themselves. Restyling every confirmation in the app is therefore an edit to this file.

## Key elements
- `dialogStore` / `queue`: the `useDialogStore()` instance, and its pending questions (oldest first) taken through `storeToRefs`.
- `current`: `queue.value.at(0)`, the entry being shown. The rest wait their turn.
- `isOpen`: a writable computed. It is `true` while the queue is non-empty. Setting it to `false` calls `dialogStore.answer(false)`, which covers Escape and a scrim click.
- `fullscreen`: from `useFullscreenDialog()`. The dialog fills the screen on a phone.
- `titleId` / `messageId`: ids from `useId()`. They feed `aria-labelledby` and `aria-describedby`.
- `useReturnFocus(() => isOpen.value)`: hands focus back to the opening control once the dialog closes.
- Template:
  - `v-dialog` with `role="alertdialog"` and `max-width` set to `DIALOG_MAX_WIDTH.form`.
  - An optional title.
  - The message.
  - An optional `RouterLink` (`current.link`) with a `label` and a `note`.
  - A cancel button, which answers `false`.
  - A confirm button, which answers `true`.
- Button labels fall back to `t('generic.cancel')` and `t('generic.confirm')`. The confirm button's color falls back to `primary`.
- `data-test` hooks: `app-dialog`, `app-dialog-message`, `app-dialog-link`, `app-dialog-link-note`, `app-dialog-cancel`, `app-dialog-confirm`.

## Relationships
This file has no graph neighbors. It imports `useDialogStore`, `DIALOG_MAX_WIDTH`, `useFullscreenDialog` and `useReturnFocus` from other modules. It also uses `vue-router` (`RouterLink`), `vue-i18n` and `pinia`, for the link, the default labels and the store refs.

## Notes
- Every close route other than the confirm button answers `false`. A dismissed question counts as a declined one, and there is no third state.
- The dialog is named by its title when one is given, and by the question otherwise.
- The link block sits outside `messageId`, so the dialog's description stays the question alone.
- The link opens in a new tab (`target="_blank"`, `rel="noopener"`).
