---
source: src/modules/users/components/UserAccessDialog.vue
source_sha256: d6b006e7c3b89c87036b4ecbe886385f1ba29752699c85787fe9e09778e124cd
context_sha256: e9a4eca012ff64c5fe4b88a1ca12c16b91a9d2216d6b44f2434e983215512e99
generated_at: 2026-12-19T11:52:50.560301+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/components/UserAccessDialog.vue

## Purpose
A dialog for an admin to change another user's (or their own) role and active status. It has a picker step (role select plus active switch) and a confirm step. The confirm step summarizes the changes and warns when the change deactivates the account, including when the target is the signed-in admin. `useUserAccessDialog()` wraps this plain `v-model` component so callers can await it as a request.

## Key elements
- **Props:** `target` (`UserAccessDialogTarget`) and `options` (`UserAccessDialogRequestOptions`). Both are `undefined` while the dialog is closed.
- **`v-model` (`isOpen`):** required boolean, declared with `defineModel`.
- **Emits:**
  - `confirm(result: UserAccessDialogResult)`
  - `cancel`
- **`step`:** `'pick' | 'confirm'`. A `watch` on `isOpen` re-seeds `selectedRole` and `selectedActive` each time the dialog opens. Values come from `options.chosenRole` / `options.chosenActive`, then from the target. It starts on `confirm` when `options.skipPicker` is set.
- **`canPickRole`:** true when `target.actions.assignRole` allows it (default true) and `grantableRoles()` is non-empty. Otherwise the select is disabled.
- **`canPickActive`:** uses `actions.deactivate` while the target is active and `actions.activate` while it is inactive. Otherwise the switch is disabled.
- **`roleChanged`, `activeChanged`, `hasChanges`:** compare the on-screen values with the target's loaded values. "Continue" is disabled without `hasChanges`.
- **`isDeactivating`, `isSelf`:** `isSelf` compares `target.id` with `session.viewer?.id`. When both are true, a warning alert shows. `isDeactivating` also turns the confirm button red (`error`).
- **`summaryLines`:** one i18n line per changed field, role first and then status.
- **`goToConfirm`, `handleConfirm`, `handleCancel`:** `handleConfirm` emits only the changed fields. Unchanged fields are `undefined`, and an empty-string role is sent as `null`. `handleCancel` closes the dialog and emits `cancel`.
- **Template:** `DialogShell` with `DIALOG_MAX_WIDTH.form`, and `data-test="user-access-dialog"`. The `v-card` renders only when `target` is set. The Back button is hidden when `skipPicker` is true.

## Relationships
- **`src/modules/users/composables/use-user-access-dialog.ts`:** supplies the `UserAccessDialogTarget`, `UserAccessDialogRequestOptions` and `UserAccessDialogResult` types. It also wires `confirm` and `cancel` onto the promise it returns to callers.
- **`src/modules/users/composables/use-role-options.ts`:** provides `grantableRoles()` and `roleOptions(...)` for the select.
- **`src/modules/users/views/UsersList.vue`, `src/modules/users/views/UserTarget.vue`:** open the dialog through the composable without `skipPicker`, so the admin picks values in the dialog. The component's doc comment names the users-list row action and the detail page's own action. It doesn't name the files, so the mapping is inferred from the graph.
- **`src/modules/users/views/UserEdit.vue`:** opens it with `skipPicker: true`, so only the confirm step runs after the values were chosen in its own form.
- **`src/modules/users/index.ts`, `src/modules/products/views/ProductCreate.vue`:** graph neighbors. Nothing in this file shows how they interact with it.
- **Tests:** `src/modules/users/tests/user-access-dialog.spec.ts`, `src/modules/users/tests/user-edit-view.spec.ts` and `src/modules/users/tests/user-target-view.spec.ts` cover it. The `data-test` attributes are its test hooks.
- **Dependencies:** `DialogShell`, `DIALOG_MAX_WIDTH`, `useSessionStore`, and `vue-i18n` (`user-access-dialog.*` and `generic.*` keys).

## Notes
- The reused instance is re-seeded only when `isOpen` changes to true. It is never seeded on mount.
- Sending only changed fields avoids calling the role endpoint with the role the account already holds, which returns a 409 `USER_ROLE_ALREADY_ASSIGNED`.
- The activate and deactivate permissions are the "ban" key, not the edit key.
- The select's "none" option is `''`, which is converted to `null` in the emitted result.
- `goToConfirm` re-checks `hasChanges` so a keyboard submit can't skip the disabled button.
