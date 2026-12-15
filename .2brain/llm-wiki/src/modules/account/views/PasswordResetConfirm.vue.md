---
source: src/modules/account/views/PasswordResetConfirm.vue
generated_at: 2026-12-14T10:36:03.646993+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/PasswordResetConfirm.vue

## Purpose
Public page where a visitor sets a new password using an emailed one-time token. It serves two routes through a `mode` prop: `reset` (ordinary password reset) and `setup` (the `account-setup` route, reached from the mail sent when staff create an account). On success it shows a toast and redirects to `Login`.

## Key elements
- **`mode` prop** (`'reset' | 'setup'`, default `'reset'`): selects the submit label and whether the Terms box is always shown.
- **`termsRequired` / `showTerms`**: `showTerms` is true in `setup` mode, or in `reset` mode once the API has answered 422 naming `termsAccepted`.
- **`namesTerms(error)`**: checks whether a rejection's `errors` array contains a `termsAccepted` field.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`): holds the form (`token`, `password`, `passwordConfirm`, `termsAccepted`) and provides error display, `isSubmitting`, `handleSubmit` and `applyServerErrors`. The zod schema has two cross-field `.refine` rules: the passwords must match, and Terms must be ticked while the box is shown.
- **`usePasswordBreachCheck`**: a watcher on `form.password` calls `checkPasswordBreach`, and the page shows a `password-breach-warning` alert when `passwordBreached` is true.
- **`useBlockingError`**: holds an inline error (`confirmError`) for failures that name no field, such as a spent or unknown token.
- **`submitForm`**: clears the inline error and calls `confirmPasswordReset(token, password, passwordConfirm, showTerms ? true : undefined)`. On success it toasts and navigates to `Login`. On failure it sets `termsRequired` if the error names Terms, then calls `applyServerErrors`, with unmapped errors going to `reportConfirmError`.
- **Template**: a `FormCard` containing the token, password and confirm fields, the strength meter, the breach alert, the conditional Terms checkbox, and an `InlineErrorAlert` in the `#after-submit` slot.
- **First `<script>` block**: sets the component name to `PasswordResetConfirmPage`.

## Relationships
- `src/modules/account/stores/auth.ts`: `useAccountAuthStore().confirmPasswordReset` performs the API call.
- `src/modules/account/schemas.ts`: `resetPasswordConfirmSchema` validates the confirm field.
- `src/modules/account/components/PasswordStrengthMeter.vue`: shown under the password field and fed the current password.
- `src/modules/account/components/TermsAcceptanceCheckbox.vue`: rendered via `v-model` on `termsAccepted` when `showTerms` is true.
- `src/modules/account/composables/use-password-breach-check.ts`: provides the advisory `breached` flag and `check` function.
- `src/modules/account/tests/password-reset-confirm-view.spec.ts` and `src/modules/account/tests/password-breach-hint.spec.ts`: tests for this view and its breach hint.
- `src/infrastructure/utils/logger.ts` and `src/modules/account/views/TwoFactorChallenge.vue` are graph neighbours, but this file contains no direct interaction with them.

## Notes
- The breach check is advisory only and never blocks submit. It works without authentication, like the page itself.
- `termsAccepted: true` is sent only when the Terms box is shown. Otherwise the argument is `undefined`.
- The token is the only credential, so `useLinkTokenCleanup` (from `@/infrastructure/utils/use-link-token.ts`, alongside `readLinkToken`, which prefills the token from the route) strips it from the URL (for example a `#token=` fragment) to keep it out of analytics and browser history.
- The final `.then(() => undefined)` discards `router.push`'s `NavigationFailure | undefined` value so the type matches `handleSubmit`'s `Promise<void>`. Navigation failures are left to the router's own error handling.
- The page does not use `LinkTokenConfirmCard`, because it has several fields, a cross-field rule and server field errors.
