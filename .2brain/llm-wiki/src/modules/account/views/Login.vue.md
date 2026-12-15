---
source: src/modules/account/views/Login.vue
source_sha256: b16789c5aa83e51d9e68910e95ec08e010eb50bc42983987ba84d6b4da317f49
context_sha256: 2c400b34fd3d415289e1d9ce0fef75b9e1839848603b1aa63668474d67f06441
generated_at: 2026-12-14T10:35:29.072721+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/Login.vue

## Purpose
The login page (component name `LoginPage`). It renders an email/password form with a "remember me" checkbox, validates it against a schema derived from the shared `usersSchema`, and authenticates through the account auth store. Depending on the login outcome, it redirects, starts a two-factor challenge, or starts an account-deletion restore flow.

## Key elements
- **`loginSchema`**: `usersSchema.pick({ email: true })` extended with `password: loginPasswordSchema`.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`): supplies `form`, `formErrors`, `showFormErrors`, `isSubmitting`, `handleSubmit` and `applyServerErrors`. It receives the `FormCard`'s `<form>` element via `card.value?.formElement`. `revalidateOn: locale` re-translates errors already on screen, and `onInvalid` adds a "fix errors" toast.
- **`submitForm`**: clears the blocking error, then calls `useAccountAuthStore().login(email, password, remember, withAntibotToken(...))`. It branches on `outcome.kind`:
  - `'deletion-pending'`: calls `useAccountDeletionRestoreStore().begin(...)` and pushes the `AccountRestoreChallenge` route.
  - `'mfa'`: calls `useAccountTwoFactorStore().beginLoginChallenge(...)` and pushes the `TwoFactorChallenge` route.
  - Otherwise: calls `redirectAfterLogin()`.
  
  The two pushes keep the current `route.query`.
- **Error handling**:
  - An antibot refusal (`isAntibotVerificationFailed`) sets `requiresHumanCheck` and reports the error through `useBlockingError`.
  - Any other error goes to `applyServerErrors`, which attaches it to the field the server named. If the server named no field, the error is reported as the blocking `loginError`.
- **Human check**: `useSlot('human-check')` supplies the widgets. They render only while `requiresHumanCheck` is true. Their `solved` event fills `antibotToken`, which is sent on the next submit.
- **`showPassword` / `toggleSize`**: the password visibility toggle (Eye/EyeOff icons). Its button size comes from `useTouchFriendlySize`.
- **Template**:
  - `FormCard` wraps the form.
  - A `RouterLink` points to `PasswordResetRequest`.
  - `InlineErrorAlert` (`data-test="login-error"`) sits in the `after-submit` slot.
  - `OAuthButtons` sits in the `footer` slot.

## Relationships
- `src/modules/account/stores/auth.ts`: `useAccountAuthStore().login` performs authentication and returns the outcome this view branches on.
- `src/modules/account/stores/two-factor.ts`: `beginLoginChallenge` receives the MFA outcome. The view then pushes `src/modules/account/views/TwoFactorChallenge.vue`.
- `src/modules/account/stores/deletion-restore.ts`: `begin` receives the deletion-pending outcome. The view then pushes the `AccountRestoreChallenge` route.
- `src/modules/account/composables/use-post-login-redirect.ts`: `redirectAfterLogin` handles the plain-session redirect.
- `src/modules/account/schemas.ts`: provides `loginPasswordSchema`.
- `src/modules/account/components/OAuthButtons.vue`: rendered in the form footer.
- `src/infrastructure/utils/logger.ts`: a graph neighbor, but the file's visible content does not use it.
- `src/modules/account/tests/login-antibot.spec.ts`, `src/modules/account/tests/login-view-i18n.spec.ts`, `src/modules/account/tests/oauth-continue.spec.ts`: specs covering this view.

## Notes
- The file has two `<script>` blocks. The plain one only sets `name: 'LoginPage'`, because `<script setup>` cannot declare a name.
- The form's `remember` is a boolean checkbox. The login contract's `remember` is a tier, and the store maps the boolean to it. That is why the form type is `Omit<LoginRequest, 'remember'> & { remember?: boolean }`.
- The human check is hidden on the first attempt and shown only after the server refuses for a missing or invalid challenge token. The form stays filled in, and the visitor solves the check and submits again.
- The schema is built once. Its messages are thunks that resolve at parse time, and `revalidateOn: locale` handles language changes for errors already displayed.
- The `.then(() => undefined)` after the redirect discards the `NavigationFailure` so the `handleSubmit` handler resolves with nothing.
