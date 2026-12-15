---
source: src/modules/users/composables/use-user-access-dialog.ts
source_sha256: 39f6d08afcf8d95573bad8e1c0fa6747dd0d52bd37cdcb05b5de17d0835ce54d
context_sha256: 4d09e8a973c98be1e35ffe953c639403ac9edf3519f53f1647261a43f7d8cae5
generated_at: 2026-12-14T13:05:17.347835+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/composables/use-user-access-dialog.ts

## Purpose
A promise wrapper around `UserAccessDialog.vue`. A caller awaits the admin's decision with `request(...).then((result) => ...)`, the same way it awaits `useDialogStore().confirm()`. It doesn't need its own open flag or resolver. The dialog stays a plain `v-model` component. This composable holds the logic that `UsersList.vue`, `UserTarget.vue` and `UserEdit.vue` would otherwise each reimplement.

## Key elements
- **`useUserAccessDialog()`** returns state for one dialog instance:
  - `isOpen` (ref): whether the dialog is shown.
  - `target` (ref): the `UserAccessDialogTarget` being acted on. It is `undefined` while closed.
  - `options` (ref): the `UserAccessDialogRequestOptions` for the open request. It is `undefined` while closed.
  - `request(target, options = {})`: sets `target` and `options`, opens the dialog, and returns a `Promise<UserAccessDialogResult | undefined>`. The promise resolves with the changed fields on confirm and with `undefined` on cancel. It never rejects.
  - `confirm(result)` and `cancel()`: handlers for the dialog's own events. Both call the internal `settleAndClose`, which sets `isOpen` to false and settles the pending promise.
- **`UserAccessDialogTarget`**: `id`, `name`, and the loaded baseline `role` and `active`. It also has an optional `actions: UserActions` from `@types`, which holds what the signed-in admin may do to this account. The dialog offers the role picker only with `assignRole`, and the status toggle only with the `activate` or `deactivate` flag for the move. If `actions` is absent, it reads as "everything".
- **`UserAccessDialogRequestOptions`**: `skipPicker`, `chosenRole` and `chosenActive`. These serve `UserEdit.vue`, whose own form already collected the values, so the dialog only runs its confirm step.
- **`UserAccessDialogResult`**: `role` and `active`. Each field is present only when it differs from the target's loaded value. `role: null` removes the staff role (the dialog's "none" option).

## Relationships
- **`UserAccessDialog.vue`**: the component this wraps. `isOpen`, `target` and `options` are bound onto it, and its events are wired to `confirm` and `cancel`.
- **`UsersList.vue`, `UserTarget.vue`, `UserEdit.vue`**: the three call sites named in the module docs. `UserEdit.vue` uses the skip-picker options.
- **`index.ts`** and **`user-access-dialog.spec.ts`**: they sit next to this file in the dependency graph, but the file's content doesn't show how they use it.
- **Store `applyAccessChange`**: the result type is documented as the input that this store action turns into an `assign-role` or `revoke-role` call and an activate or deactivate call. The store isn't imported here.

## Notes
- `settle` is a plain closure variable, not a ref. Each `useUserAccessDialog()` call has its own `settle`, so one instance tracks only one pending request.
- Calling `request()` again while a request is pending replaces `settle`. The earlier promise is never resolved.
- `confirm` and `cancel` close the dialog and then call `settle` if one exists. They are safe to call when nothing is pending.
- `target` and `options` are not cleared on close. The "`undefined` while closed" in their doc comments holds only before the first `request()`.
