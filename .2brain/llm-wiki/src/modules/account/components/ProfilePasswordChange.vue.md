---
source: src/modules/account/components/ProfilePasswordChange.vue
generated_at: 2026-12-19T11:08:41.816681+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/ProfilePasswordChange.vue

## Purpose
A collapsible "change password" form for the profile page. The visitor proves their current password and sets a new one, with no email round-trip (unlike the reset flow). The form sits behind a toggle button so the profile page doesn't open with three forms visible at once.

## Key elements
- **Named `<script>` block**: sets `name: 'ProfilePasswordChange'` for devtools and `<KeepAlive>`. `<script setup>` can't declare a name itself.
- **`useStructureFormValidation(...)`** (from `@guebbit/vue-toolkit`): provides `form`, `formErrors`, `showFormErrors`, `isSubmitting`, `handleSubmit`, `applyServerErrors` and `resetForm`.
  - The zod schema requires `currentPassword`, validates `password` with `usersPasswordSchema` from `@/modules/users`, and requires `passwordConfirm`.
  - A `superRefine` adds a `passwordConfirm` issue when the two passwords differ.
  - `revalidateOn: locale` re-validates messages when the language changes.
  - `onInvalid` toasts `generic.fix-errors`.
  - `formElement` lets the toolkit focus the first invalid field.
- **`usePasswordBreachCheck()`**: gives `breached` and `check`. A `watch` on the form's `password` value calls `check` on every keystroke. The composable debounces it.
- **`useBlockingError()`**: gives `message`, `report` and `clear` for an in-form error shown through `InlineErrorAlert`.
- **`closeForm()`**:
  - resets the form and clears the blocking error;
  - moves focus to the toggle button if focus was inside the form;
  - hides the form.
  - It is also registered with `useResetOnViewerChange`.
- **`submitPasswordChange()`**: runs `handlePasswordSubmit`, which gates on validity. It then calls `changePassword(currentPassword, password, passwordConfirm)`.
  - **On success**: toasts `profile-page.success-password-change`, calls `closeForm()`, then fires `fetchSessions()` as a best-effort refresh whose failure is swallowed.
  - **On failure**: calls `applyServerErrors(error, { onUnmapped: () => reportPasswordChangeError(error) })`. Mapped errors land on fields, and anything else blocks the form in place.
- **Template**: a toggle button (`data-test="toggle-change-password"`, with `aria-expanded` and `aria-controls` set from `useId()`) and a `v-show` form inside `v-expand-transition`. The form has three password fields, a `PasswordStrengthMeter`, a breach warning alert, a submit button and an `InlineErrorAlert`. Field errors are shown only when `showPasswordErrors` is true, via `fieldErrorProps`.

## Relationships
- **`src/modules/account/stores/profile.ts`**: `useAccountProfileStore().changePassword` performs the change.
- **`src/modules/account/stores/sessions.ts`**: `useAccountSessionsStore().fetchSessions` refreshes the device-sessions list after success. A live password change revokes every other session server-side, so the list would otherwise go stale.
- **`src/modules/account/components/PasswordStrengthMeter.vue`**: rendered under the new-password field and fed the form's `password` value.
- **`src/modules/account/composables/use-password-breach-check.ts`**: supplies the advisory breach flag and debounced check.
- **`src/modules/account/views/Profile.vue`**: the profile page that hosts this component. The component's comments say Profile can stay mounted across viewers.
- **`src/modules/account/tests/password-breach-hint.spec.ts`** and **`src/modules/account/tests/password-change-sessions-refresh.spec.ts`**: specs covering the breach hint and the sessions refresh.
- **`src/modules/account/index.ts`**: the account module's entry point.
- **`src/infrastructure/utils/logger.ts`**: listed as a graph neighbor, but this file doesn't use it directly.

## Notes
- The breach check is advisory only and never blocks submit. The template comment says the password-set paths are still checked server-side.
- A rejected submit, such as a wrong current password, blocks the form in place through `useBlockingError` instead of toasting.
- **Viewer-change guards**: the submit captures the signed-in viewer's id (from `useSessionStore` in `@/infrastructure/session.ts`) before the request. If it differs when the response lands, a success or failure is ignored, so one person's result never reaches the next person. `useResetOnViewerChange(closeForm)` also clears a stale password when the viewer changes while the form is open.
- The `fetchSessions()` call is wrapped in `Promise.resolve().then(...).catch(() => undefined)`. A failed or synchronously throwing refresh therefore can't surface as the form's error.
- The toggle's focus restore casts `toggleButton.value?.$el` to `HTMLElement`, because a Vuetify button's root is a native `<button>`.
- The form uses `novalidate` and `v-show`, not `v-if`. Its fields stay mounted while hidden.
