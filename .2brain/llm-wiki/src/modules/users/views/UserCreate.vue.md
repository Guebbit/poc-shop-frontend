---
source: src/modules/users/views/UserCreate.vue
source_sha256: efaf9bee03b154ef837d1c2f08c7ebbff0351006b556ed1b2536d90b014590a6
context_sha256: a535faff33999d137e054d2f3dbea710de46c77862f0e0f7f8ad7372078a5dc4
generated_at: 2026-12-14T13:10:57.098232+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/views/UserCreate.vue

## Purpose
Admin-facing "create user" page. It renders a form (email, username, optional avatar, role, locale, active switch) and creates the user through the users store. There is no password field. The page tells the admin that the new owner is emailed a link to choose their own credential.

## Key elements
- **Named component block** – a separate `<script>` sets `name: 'UserCreatePage'`, because `<script setup>` can't declare one.
- **`createSchema`** – `usersSchema.pick({ email, username })` extended with optional `role`, `active`, `locale` and `imageUpload` (`imageUploadSchema`).
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`) – supplies `form`, `formErrors`, `isDirty`, `isSubmitting`, `handleSubmit` and `applyServerErrors`.
  - The initial state is `{ active: true }`, which mirrors the API default.
  - It revalidates when `locale` changes.
  - An invalid submit shows a `generic.fix-errors` toast.
  - The `<form>` element is read lazily from the `FormCard` ref.
- **`useLeaveGuard(isDirty, () => session.isAuth)`** – warns before a half-filled form is lost. `markSaved()` lifts the guard after a successful create.
- **`useAxiosUploadProgress`** – `trackUpload` wraps the create call. `uploadProgress` feeds `FormImageUpload`.
- **`localeOptions`** – built from `supportedLanguages`, with titles from `generic.<code>` translations.
- **`useBlockingError`** – supplies `submitError`, `reportSubmitError` and `clearSubmitError`. The error renders in `InlineErrorAlert` instead of a toast.
- **`submitForm`** – clears the previous error and runs `handleSubmit`. It calls `createUser(...)`, passing the request options from `trackUpload`. On success it calls `markSaved()`, shows a success toast and pushes to the `UserTarget` route with the new id. Server errors go to `applyServerErrors`. Errors that can't be mapped to a field go to `reportSubmitError`.

## Relationships
- **`src/modules/users/store.ts`** – `useUsersStore().createUser` does the creation. The multipart-versus-JSON choice lives in the store, not here.
- **`src/modules/users/schemas.ts`** – `usersSchema` provides the email and username validation.
- **`src/modules/users/composables/use-role-options.ts`** – `grantableRoles()` and `roleOptions()` supply the role select. The select is hidden when `grantableRoles()` is empty.
- **`src/infrastructure/utils/logger.ts`** – no use is visible in this file.
- **`src/modules/account/views/TwoFactorChallenge.vue`** – no direct interaction is visible in this file.
- **`src/modules/users/tests/user-create-view.spec.ts`** – the spec for this view. Its contents aren't shown here.
- **Other collaborators** – `FormCard`, `FormImageUpload`, `InlineErrorAlert`, `useSessionStore`, `useNotificationsStore`, `routerLinkI18n`, and the `UsersList` and `UserTarget` routes.

## Notes
- The `FormCard` back link goes to `UsersList`.
- Navigation after success is fire-and-forget (`void router.push`). A navigation failure therefore can't turn a completed create into an error toast. vue-router reports such failures through `router.onError`.
- The `formElement` getter carries an ESLint suppression, because TypeScript-ESLint can't resolve the `FormCard` instance type.
- Fields have `data-test` attributes (`user-email`, `user-username`, `user-role`, `user-locale`, `user-active`, `user-setup-email-note`, `user-create-submit-error`) for tests.
