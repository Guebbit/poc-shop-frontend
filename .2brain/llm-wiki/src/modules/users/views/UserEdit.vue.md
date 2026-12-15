---
source: src/modules/users/views/UserEdit.vue
source_sha256: f78c31d498ae41ad1263d4c4f09f31875b97e7aa58bb11648e442b74c161b0d2
context_sha256: 315dea729d0230db221041ebd8bade3eafe7d8af1b6367191f5f6b686a0ae3f2
generated_at: 2026-12-14T13:11:19.737631+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/views/UserEdit.vue

## Purpose
Admin page for editing an existing user: username, role, locale, phone, website and avatar. It deliberately has no email or password field, because credentials belong to their owner. Each control is enabled or hidden according to the server-provided `actions` on the user record. Role changes and deactivation are gated by a confirmation dialog.

## Key elements
- **Component name block**: a plain `<script>` block exports `name: 'UserEditPage'`, since `<script setup>` can't declare one.
- **`id` prop**: the optional route param identifying the user.
- **`UserEditForm` / `editSchema`**: the form model, and a Zod schema built from `usersSchema.pick({ username, phone, website })`. It is extended with `role`, `locale` and `imageUpload` (`imageUploadSchema`), where an empty avatar means "leave as is". The schema is built once, and its messages are thunks resolved at parse time.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`): provides `form`, `formErrors`, `isDirty`, `isSubmitting`, `handleSubmit`, `activateAutoHydrate` and `applyServerErrors`.
  - Validation reruns when the locale changes.
  - An invalid submit toasts `generic.fix-errors`.
- **Auto-hydrate**: fills the form from `currentUser`, wrapped in `holdWhileSubmitting`. `role` falls back to `''` so the change check in `submitForm` compares against a concrete baseline.
- **`rowActions`, `canEditRole`**: derived from `currentUser.actions`. Nothing is allowed while the record is still loading. `canEditRole` requires `assignRole` and at least one grantable role.
- **`localeOptions`**: built from `supportedLanguages`.
- **`useUserAccessDialog()`**: supplies the dialog state and `request`/`confirm`/`cancel`. Requests here use `skipPicker: true`, so only the confirm step runs.
- **`useUserSummary`**: supplies `heroTitle`, `heroDescription`, `userRole` and `userStatus`.
- **`useBlockingError`**: supplies `submitError`, `reportSubmitError`, `warnSubmit` and `clearSubmitError`. Save failures show in an `InlineErrorAlert` next to the button, not as a toast.
- **`useStaleRecord`**: handles a 412 response (someone else edited the user). `reloadLatest` refetches with `fetchUser(id, { forced: true })`, which re-hydrates the form and refreshes the ETag.
- **`useLeaveGuard`** (with `markSaved`): warns before navigating away from a dirty form.
- **`useAxiosUploadProgress`**: `sendUserUpdate` wraps `updateUser` in `trackUpload` to drive the avatar progress bar.
- **`onUserSaved`**: clears `form.imageUpload`, calls `markSaved()` and toasts success.
- **`submitForm`**: runs `handleSubmit` and does nothing without an `id` or a loaded record.
  1. If `role` differs from the loaded record, it awaits `requestAccessConfirmation`.
  2. On confirmation, it sends the profile `PATCH` first, skipping it when no profile field or image changed.
  3. It then calls the role door (`assign-role`, or `revoke-role` for the empty "no staff role" choice).
  4. An unchanged role never reaches the role door, so an editor without `assignRole` can still save the profile.
- **Store actions**: `activateUser`, `deactivateUser` and `applyAccessChange` come from `useUsersStore`. Status changes are separate actions, not part of the `PATCH`.
- **UI building blocks**: `ItemDetailLayout`, `CardDetail`, `RecordAsideCard`, `ItemDetailHero`, `CardMaterialStat`, `FormImageUpload`, `InlineErrorAlert` and `UserAccessDialog`.

## Relationships
- `src/modules/users/store.ts` (`useUsersStore`): the source of `currentUser` and `loading`, and the provider of `updateUser`, `fetchUser`, `watchUser`, `activateUser`, `deactivateUser` and `applyAccessChange`.
- `src/modules/users/schemas.ts` (`usersSchema`): supplies the shared field rules for username, phone and website.
- `src/modules/users/components/UserAccessDialog.vue`: the confirm dialog, driven by `src/modules/users/composables/use-user-access-dialog.ts`.
- `src/modules/users/composables/use-role-options.ts`: supplies `grantableRoles` and `roleOptions` for the role select.
- `src/modules/users/composables/use-user-summary.ts`: supplies the hero title, description and chips.
- `src/infrastructure/utils/logger.ts` and `src/modules/account/views/TwoFactorChallenge.vue` are graph neighbors. The visible part of the file has no direct use of either.
- `src/modules/users/tests/user-edit-view.spec.ts`: the view's spec.
- `useSessionStore` supplies `isAuth` to the leave guard.

## Notes
- The role is not a field of the `PATCH`. It is sent separately, after the profile has saved.
- Deactivating also goes through `UserAccessDialog`, because it logs the account out everywhere.
- `activate` and `deactivate` buttons appear only when the server's `actions` say the move would be accepted.
- Without `update`, the profile fields are disabled. Without `assignRole`, the role select is disabled.
- Multipart upload is used only when a new avatar is attached.
- Cancelling the access dialog leaves the form untouched and sends nothing.
