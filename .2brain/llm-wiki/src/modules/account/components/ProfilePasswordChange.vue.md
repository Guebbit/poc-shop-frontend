---
source: src/modules/account/components/ProfilePasswordChange.vue
generated_at: 2026-12-14T10:10:47.971266+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/ProfilePasswordChange.vue

## Purpose
A collapsible "change password" form for the profile page. The visitor proves their current password and sets a new one directly, with no email round-trip (unlike the reset flow). It is collapsed behind a toggle so the profile page does not open with three forms visible at once.

## Key elements
- **Dual script blocks**: a plain `<script>` exports `name: 'ProfilePasswordChange'` (for devtools and `<KeepAlive>`), and `<script setup>` holds the logic.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`): supplies `passwordForm`, the error surface, `isSubmitting`, `handleSubmit`, `applyServerErrors` and `resetForm`.
  - The zod schema requires `currentPassword`, validates `password` with `usersPasswordSchema`, and requires `passwordConfirm`.
  - A `superRefine` adds a "passwords don't match" issue on `passwordConfirm`.
  - Messages are lazy i18n thunks. Validation re-runs when `locale` changes.
  - An invalid submit toasts `generic.fix-errors`.
- **`showChangePassword`, `passwordFormId`, `toggleButton`**: the toggle state, the id used for `aria-controls`, and the toggle ref used for focus return.
- **`usePasswordBreachCheck`**: a `watch` on the new-password field calls `check(password)` on every keystroke, and a `v-alert` shows when `breached` is true.
- **`useBlockingError`**: holds `passwordChangeError`, which `InlineErrorAlert` renders inside the form.
- **`closeForm`**: resets the form, clears the blocking error, moves focus to the toggle if focus was inside the form, then hides the form.
- **`submitPasswordChange`**: wraps `handlePasswordSubmit`.
  - It records `session.viewer?.id` before calling `changePassword(current, new, confirm)`.
  - On success it toasts `profile-page.success-password-change`, calls `closeForm()`, then calls `fetchSessions()` best-effort.
  - On failure it calls `applyServerErrors`, and `onUnmapped` reports the error via `reportPasswordChangeError`.
- **Template**: a toggle button (`aria-expanded` and `aria-controls`), plus a `v-show` form inside `v-expand-transition`. The form has three password fields, `PasswordStrengthMeter`, the breach warning, a submit button with a loading state, and the inline error alert. `data-test` attributes are present on the interactive elements.

## Relationships
- `src/modules/account/stores/profile.ts`: provides `useAccountProfileStore().changePassword`, which performs the change.
- `src/modules/account/stores/sessions.ts`: provides `useAccountSessionsStore().fetchSessions`, called after a successful change to refresh the device-sessions list.
- `src/modules/account/components/PasswordStrengthMeter.vue`: rendered under the new-password field and fed the new password value.
- `src/modules/account/composables/use-password-breach-check.ts`: provides the advisory breach check.
- `src/modules/account/views/Profile.vue`: the page that hosts this component.
- `src/modules/account/tests/password-breach-hint.spec.ts` and `src/modules/account/tests/password-change-sessions-refresh.spec.ts`: specs covering the breach hint and the sessions refresh after a password change.
- `src/infrastructure/utils/logger.ts` and `src/modules/account/index.ts` are graph neighbors, but this file has no visible direct use of either.
- Outside the neighbor list, it also uses:
  - `@/modules/users` (`usersPasswordSchema`)
  - the session store from `@/infrastructure/session.ts` (`useSessionStore`)
  - `useBlockingError` and `useResetOnViewerChange` from infrastructure utils
  - `InlineErrorAlert`
  - `fieldErrorProps`

## Notes
- **Breach check is advisory.** It never blocks submit. The password-set paths are checked again server-side regardless.
- **Errors stay on the form.** Failures block the form in place via `useBlockingError` instead of toasting. A wrong current password comes back from the API as a validation error.
- **Viewer-change guards.** `submitPasswordChange` compares `session.viewer?.id` before and after the request and drops a late success or failure if the viewer changed, so it cannot mark or toast the next person's form. `useResetOnViewerChange(closeForm)` clears the form when the viewer changes, because Profile can stay mounted with the last password still in it.
- **Sessions refresh is isolated.** It runs in its own `Promise.resolve().then(...).catch(() => undefined)` so a failed or synchronously throwing refresh only leaves the sessions panel stale and never becomes this form's error. A live password change revokes all other sessions server-side, which is why the refresh is needed.
- **Focus handling.** `closeForm` moves focus to the toggle before hiding the form, so keyboard focus is not lost. It casts the Vuetify button's `$el` to `HTMLElement`.
- **Error display.** Field errors show only while `showPasswordErrors` is true.
