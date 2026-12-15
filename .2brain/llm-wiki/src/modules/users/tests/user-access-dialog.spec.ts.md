---
source: src/modules/users/tests/user-access-dialog.spec.ts
source_sha256: bc48a07b9d06e27b912a55e7b04e4e58a08f415fe30403e2f32efaefee852bfe
context_sha256: c6e784bbcbfee86af7e381a7cd44738a150a829ded8f9402440d8ab851006f38
generated_at: 2026-12-14T13:09:12.878344+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/user-access-dialog.spec.ts

## Purpose
Vitest spec for `UserAccessDialog.vue`. It mounts the component directly with Vuetify's `v-dialog` stubbed to a plain `<div><slot /></div>`, so the content renders whatever the open state. It covers the picker → confirm flow, the skip-picker entry that `UserEdit.vue` uses, the self-deactivation warning, the confirm payload (only changed fields), and which controls the picker enables.

## Key elements
- `mountDialog(props)` mounts the dialog with `modelValue: false`, then sets it to `true`. This is the same transition `useUserAccessDialog().request()` makes, and the component's `watch(isOpen, ...)` seeds `selectedRole`/`selectedActive` from it. It takes `target` and optional `options`, and returns a promise of the wrapper.
- `beforeEach` creates a fresh Pinia and sets `useSessionStore().grantableRoles` to `['customer', 'manager', 'admin']`. It also loads the `en` locale.
- `describe('UserAccessDialog')` covers flow and payload:
  - The dialog starts on the picker, and Continue is disabled until something changes.
  - Continue then confirm emits `confirm` with only the changed fields, e.g. `{ role: undefined, active: false }`.
  - `skipPicker` goes straight to the confirm step, with no role picker and no back button.
  - A skip-picker confirm emits the chosen role, with an unchanged `active` sent as `undefined`.
  - A `chosenRole` of `''` ("none") is emitted as `role: null`.
  - Cancel emits only `cancel`.
  - `user-access-self-warning` appears only when the signed-in viewer deactivates their own account. It does not appear when deactivating someone else.
- `disabledOf(wrapper, test)` checks for the `v-input--disabled` class on a `data-test` element.
- `describe('UserAccessDialog — what the picker offers')` checks how the target's `actions` and the session's `grantableRoles` drive the controls:
  - The role select follows `assignRole`. This holds for the caller's own account too.
  - The status switch follows `deactivate` while the user is active.
  - Empty `grantableRoles` disables the role select.
  - For a caller who can grant only `support`, the select items are "No staff role (customer)", `support`, and the account's current role `manager`.

## Relationships
- `UserAccessDialog.vue` is the component under test. It is driven through `data-test` selectors (`user-access-role`, `-active`, `-continue`, `-confirm`, `-back`, `-cancel`, `-self-warning`) and its `confirm`/`cancel` emits.
- `use-user-access-dialog.ts` supplies only the `UserAccessDialogTarget` and `UserAccessDialogRequestOptions` types. The composable itself is not run.
- `fixtures-users.ts` supplies `ALL_USER_ACTIONS` and `userActionsOf(...)`, which build the per-row `actions` objects.
- `wire-modules.ts` provides `wireModulesIntoCore()`, which is called once at module load.

## Notes
- The `v-dialog` stub technique is shared with `entries-import-dialog.spec.ts`.
- Tests return promises (`.then` chains) rather than using `async`/`await`.
- The viewer is set through `useSessionStore().viewer` only in the self-warning and own-role tests.
