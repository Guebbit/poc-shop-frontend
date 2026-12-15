---
source: src/modules/users/components/UserAccessDialog.vue
generated_at: 2026-12-14T13:04:56.825737+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/components/UserAccessDialog.vue

## Purpose
A dialog for an admin to change another user's (or their own) role and active status. It has two steps: a picker (role select plus active switch) and a confirm step. The confirm step names the target user and lists the changes. When the change deactivates the account, it warns that this logs the user out everywhere, with an extra warning if the target is the signed-in admin. It is one component with two entry points, and `useUserAccessDialog()` turns its `v-model` into an awaitable request.

## Key elements
- **Props**: `target` (`UserAccessDialogTarget`) and `options` (`UserAccessDialogRequestOptions`). Both are `undefined` while the dialog is closed.
- **`v-model`** (`isOpen`): required boolean, declared with `defineModel`.
- **Emits**: `confirm` with a `UserAccessDialogResult`, and `cancel`.
- **`step`**: `'pick' | 'confirm'`. When `options.skipPicker` is set, the dialog starts on `confirm`.
- **Open watcher**: each time the dialog opens, it re-seeds `selectedRole` and `selectedActive`. It uses `options.chosenRole` / `chosenActive` first, then the target's values. It also picks the starting step. It does not run on mount, because one instance is reused across rows.
- **`canPickRole`**: true when `target.actions.assignRole` allows it (default true) and `grantableRoles()` is non-empty.
- **`canPickActive`**: uses `actions.deactivate` while the target is active and `actions.activate` while it is not. Both default to true.
- **`roleChanged` / `activeChanged` / `hasChanges`**: compare the on-screen values to the target's loaded values. "Continue" is disabled when `hasChanges` is false.
- **`isDeactivating` / `isSelf`**: `isDeactivating` makes the confirm button red (`error`). `isSelf` compares `target.id` with `session.viewer?.id` (from `useSessionStore()`) and, together with `isDeactivating`, shows the self-deactivation warning.
- **`summaryLines`**: one i18n line per changed field, in a fixed order (role, then status).
- **`handleConfirm`**: emits only the fields that changed. An unchanged field is `undefined`, and a cleared role (`''`) becomes `null`.
- **`handleCancel`**: closes the dialog and emits `cancel`.
- **Template**: a `DialogShell` (imported from `@/ui/organisms/DialogShell.vue`) at `DIALOG_MAX_WIDTH.form`, with `data-test` hooks such as `user-access-role`, `user-access-active`, `user-access-continue`, `user-access-back`, `user-access-confirm` and `user-access-self-warning`. The Back button is hidden when `skipPicker` is set.

## Relationships
- **`src/modules/users/composables/use-user-access-dialog.ts`**: supplies the target, options and result types. It also drives the component, wiring `confirm` and `cancel` onto the promise it returns to callers.
- **`src/modules/users/composables/use-role-options.ts`**: `useRoleOptions()` provides `grantableRoles` and `roleOptions` for the select.
- **`src/modules/users/views/UserEdit.vue`**: opens the dialog with `skipPicker: true`, because it already collected the values in its own form. Only the confirm step runs.
- **`src/modules/users/views/UsersList.vue`** and **`src/modules/users/views/UserTarget.vue`**: open it with `skipPicker` unset, so the admin chooses the values here.
- **Tests**: `src/modules/users/tests/user-access-dialog.spec.ts` covers the component directly. `src/modules/users/tests/user-edit-view.spec.ts` and `src/modules/users/tests/user-target-view.spec.ts` cover it through the views.
- **`src/modules/users/index.ts`** and **`src/modules/products/views/ProductCreate.vue`** are graph neighbors. The file content does not show how they use this component.

## Notes
- The result carries only changed fields. This avoids calling the role endpoint with the role the account already holds, which would return a 409 `USER_ROLE_ALREADY_ASSIGNED`.
- The select's "none" option is `''`. `handleConfirm` maps it to `null`, which is the contract's way to say "no role".
- The `deactivate` and `activate` actions gate the status switch. They are the "ban" key, not the edit key.
- `goToConfirm` re-checks `hasChanges` so a keyboard submit cannot skip the disabled button.
