---
source: src/modules/account/views/PasswordResetConfirm.vue
source_sha256: a61117dfe95ed650307f8ee1ab2ac790e20a95fedd213d48639936952e9efd1d
context_sha256: 878050fd48a0dd404335aa4e548295e633254f489658b3a7064b6bd535a08e9e
generated_at: 2026-12-19T11:17:40.544004+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/PasswordResetConfirm.vue

## Purpose
Public page that confirms a password reset. The emailed one-time token is the credential, and the page sets a new password through the account auth store. One component serves two routes through a `mode` prop: `reset` (the normal reset link) and `setup` (the link sent when staff create an account). On success it shows a toast and redirects to `Login`.

## Key elements
- **`mode` prop** (`'reset' | 'setup'`, default `'reset'`): picks the submit label (`account-setup-page.button-submit` or `password-reset-confirm-page.button-submit`). It also decides whether the Terms box always shows.
- **Named component block**: a separate `<script>` block sets `name: 'PasswordResetConfirmPage'`, which `<script setup>` can't do.
- **`PasswordResetConfirmForm`**: form state with `token`, `password`, `passwordConfirm` and `termsAccepted`.
- **Form validation**: `useStructureFormValidation` (from `@guebbit/vue-toolkit`) supplies `form`, `formErrors`, `showFormErrors`, `isSubmitting`, `handleSubmit` and `applyServerErrors`.
  - The zod schema uses `usersPasswordSchema` for the password and `resetPasswordConfirmSchema` for the confirmation.
  - One `.refine` checks that the two passwords match. A second requires `termsAccepted` only while the Terms box is shown.
  - Validation reruns when the locale changes (`revalidateOn: locale`). Invalid input triggers a `generic.fix-errors` toast.
- **`termsRequired` / `showTerms`**: `showTerms` is true in `setup` mode, or in `reset` mode once `termsRequired` is set. `termsRequired` is set when a rejection is a 422 naming `termsAccepted` (checked by `namesTerms`).
- **`submitForm`**:
  1. Clears any previous blocking error.
  2. Calls `confirmPasswordReset(token, password, passwordConfirm, showTerms ? true : undefined)`.
  3. On success, adds a success toast and pushes the `Login` route.
  4. On failure, sets `termsRequired` if the error names terms, then calls `applyServerErrors`. Errors that map to no field go to `reportConfirmError`.
- **`useBlockingError`**: holds `confirmError` and `confirmErrorType`. These render in `InlineErrorAlert` in the `#after-submit` slot, next to the submit button.
- **Breach check**: `usePasswordBreachCheck` returns `breached` and `check`. A `watch` on `form.password` calls `check` on every change. The check is debounced inside the composable. A warning `v-alert` appears when `passwordBreached` is true.
- **Template**: a `FormCard` containing the token field, the password field, `PasswordStrengthMeter`, the breach alert, the confirm field and a conditional `TermsAcceptanceCheckbox`. The card has a back link to `Login`.

## Relationships
- **`src/modules/account/stores/auth.ts`**: `useAccountAuthStore().confirmPasswordReset` performs the actual reset call.
- **`src/modules/account/schemas.ts`**: supplies `resetPasswordConfirmSchema`. `usersPasswordSchema` comes from `@/modules/users`.
- **`src/modules/account/components/PasswordStrengthMeter.vue`**: shows strength for the typed password.
- **`src/modules/account/components/TermsAcceptanceCheckbox.vue`**: the Terms tick, bound to the form's `termsAccepted` field.
- **`src/modules/account/composables/use-password-breach-check.ts`**: provides the advisory breach state. It is covered by `src/modules/account/tests/password-breach-hint.spec.ts`.
- **`src/modules/account/tests/password-reset-confirm-view.spec.ts`**: tests for this view.
- **`src/infrastructure/utils/logger.ts`** and **`src/modules/account/views/TwoFactorChallenge.vue`**: neighbors in the dependency graph. This file does not use either directly.
- It also uses `FormCard`, `InlineErrorAlert`, `use-blocking-error`, `use-link-token` (`readLinkToken`, `useLinkTokenCleanup`), `routerLinkI18n` and `fieldErrorProps`.

## Notes
- The token is prefilled from the link with `readLinkToken(route)`. `useLinkTokenCleanup` then removes it from the URL (for example a `#token=` fragment). This keeps it out of analytics events and browser history.
- The breach check never blocks submission. The server re-checks the password regardless.
- The Terms tick is sent only when the box is shown. Otherwise `undefined` is passed.
- Errors that name no field (such as a spent or unknown token) show inline next to the submit button, not as a toast.
- `.then(() => undefined)` after `router.push` discards the `NavigationFailure | undefined` value so the result matches the submit handler's `Promise<void>`. Failed navigations are left to the router's own error handling.
- The module comment says this page is deliberately not built on `LinkTokenConfirmCard`. It is a multi-field form with a cross-field rule and server field errors.
