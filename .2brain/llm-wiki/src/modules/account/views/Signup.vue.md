---
source: src/modules/account/views/Signup.vue
source_sha256: 51f6c5fdfe1e68bcc9a95914b1292b7fbe3855b497c5b53160da65f9dbaebdb6
context_sha256: 222206177fb417c0b62218d397bb86467afc52e1cc567357a2f39e5db6e71e2a
generated_at: 2026-12-14T10:37:01.875255+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/Signup.vue

## Purpose
The signup page of the account module. It renders a registration form (email, password, confirmation, optional avatar, terms and analytics-consent checkboxes) inside `FormCard`. It validates the form with a zod schema, creates the account through the auth store, optionally uploads the avatar, and then redirects the now-logged-in user.

## Key elements
- **Named component block**: a plain `<script>` block exports `name: 'SignupPage'`, because `<script setup>` cannot declare a name.
- **`signupSchema`**: built from `usersSchema.pick({ email })` extended with:
  - `password` (`usersPasswordSchema`);
  - `passwordConfirm` (`signupPasswordConfirmSchema`);
  - a `termsAccepted` boolean that must be `true`;
  - an `analyticsConsent` boolean with no refine;
  - `imageUpload` (`imageUploadSchema`).

  A final `.refine` checks that `password` equals `passwordConfirm`, and attaches the error to `passwordConfirm`. Error messages are thunks that call `t(...)`.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`): supplies `form`, `formErrors`, `showFormErrors`, `isSubmitting`, `handleSubmit` and `applyServerErrors`.
  - `revalidateOn: locale` re-translates errors already on screen.
  - `onInvalid` shows a `generic.fix-errors` toast.
- **Password breach check**: a `watch` on `form.password` calls `checkPasswordBreach`. When `passwordBreached` is true, the template shows a warning `v-alert`. It is advisory only and never blocks submit.
- **`uploadPickedAvatar()`**: if an image was picked, it calls `setAvatarAfterSignup` wrapped in `trackUpload`, which feeds `uploadProgress` to `FormImageUpload`. A failure is caught and shown as a toast, so it does not fail the signup.
- **`humanChecks` / `antibotToken`**: widgets from `useSlot('human-check')` are rendered with `<component :is>`. Their `@solved` event stores the token. The token is passed to `signup` through `withAntibotToken(antibotToken.value)`.
- **`submitForm()`**: clears the blocking error, then calls `handleSubmit` with this sequence:
  1. `signup({ email, password, passwordConfirm, termsAccepted, analyticsConsent }, withAntibotToken(...))`
  2. `uploadPickedAvatar()`
  3. `redirectAfterLogin()`
  4. a toast with `signup-page.success-email-code-sent`

  On failure, `applyServerErrors(error, { onUnmapped: () => reportSignupError(error) })` maps the error to the field the server named. If the server named none, `reportSignupError` shows it in the `InlineErrorAlert` below the submit button (`#after-submit` slot).
- **`useBlockingError()`**: provides `signupError`, `signupErrorType`, `reportSignupError` and `clearSignupError` for that inline alert.

## Relationships
- **`src/modules/account/stores/auth.ts`**: `useAccountAuthStore` supplies `signup` and `setAvatarAfterSignup`.
- **`src/modules/account/composables/use-post-login-redirect.ts`**: `redirectAfterLogin` runs after signup, so `?continue=` is honoured like the login steps do. This is covered by `src/modules/account/tests/signup-continue.spec.ts` and `src/modules/account/tests/oauth-continue.spec.ts`.
- **`src/modules/account/composables/use-password-breach-check.ts`**: provides the debounced, advisory breach check. Tests are in `src/modules/account/tests/password-breach-hint.spec.ts`.
- **`src/modules/account/schemas.ts`**: supplies `signupPasswordConfirmSchema`.
- **`src/modules/account/components/PasswordStrengthMeter.vue`**: renders under the password field.
- **`src/modules/account/components/TermsAcceptanceCheckbox.vue`**: bound with `v-model` to the form's `termsAccepted` value.
- **`src/modules/account/components/OAuthButtons.vue`**: imported by the file. Its placement falls in the part of the template that was not available, so it is not described here.
- **`src/modules/account/tests/signup-antibot.spec.ts`**: tests the human-check and antibot token flow.
- **`src/infrastructure/utils/logger.ts`** and **`src/modules/account/views/TwoFactorChallenge.vue`**: graph neighbors. No interaction is visible in the portion of the file available here.
- **Outside the neighbor list**: the file also depends on `@/ui` components (`FormCard`, `FormImageUpload`, `InlineErrorAlert`), `@/modules/users` schemas, the human-check slot helper (`useSlot`), and the `@/infrastructure` helpers `use-blocking-error`, `uploads` and `http/antibot`.

## Notes
- Signup does log the user in. `POST /account/signup` sets the session cookies, and the router's restore guard mints the access token on the way to `Home`. The new account is `unverified`.
- The avatar is sent as a separate follow-up request, because the signup endpoint takes no file. A failed upload is reported but does not fail the signup. The profile page is where to retry.
- `termsAccepted` is the only required checkbox. The contract enforces it server-side too, so the client refine is not the only guard. `analyticsConsent` is opt-in and cannot fail validation.
- The human-check widgets attach unconditionally, because the signup endpoint is always guarded by `humanChallengeGate`. They are rendered only when a provider fills the slot.
- The password breach check is debounced inside the composable, not in the watcher.
