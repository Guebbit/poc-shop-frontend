---
source: src/modules/account/views/PasswordResetRequest.vue
source_sha256: cd96e5fb2c295148c4efcd2e2724e5974cf34f50aac6d5aa1e1957c204b461b9
context_sha256: e005d033b5fad79f27876042c1855654f152e0b219305d63a577b3853501d04a
generated_at: 2026-12-14T10:36:17.304344+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/PasswordResetRequest.vue

## Purpose
Public page where a visitor enters their email to request a password-reset email. It validates the email, optionally attaches a human-check (antibot) token, calls the backend, and shows a success toast. The header comment says the same acknowledgement is shown whether or not the account exists (enumeration safety).

## Key elements
- **Named component block**: a plain `<script>` exports `name: 'PasswordResetRequestPage'`, which gives the SFC a stable name for devtools and `<KeepAlive>`.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`): holds the `{ email }` form state and validates it against `usersSchema.pick({ email: true })`.
  - It revalidates when the locale changes (`revalidateOn: locale`).
  - Its `formElement` is read from the `FormCard` ref.
  - On invalid input it shows a `generic.fix-errors` toast.
- **`submitForm`**: clears any previous blocking error, then calls `handleSubmit`. The handler runs `requestPasswordReset(email, withAntibotToken(antibotToken))` and then shows the `password-reset-request-page.success` toast. A rejection goes to `applyServerErrors`, which maps errors to the fields the server named. Anything unmapped goes to `reportRequestError`.
- **`useBlockingError`**: provides `requestError`, `requestErrorType`, `reportRequestError` and `clearRequestError`. It keeps non-field API failures next to the submit button instead of in a toast.
- **`humanChecks = useSlot('human-check')`** and **`antibotToken`**: each human-check component is rendered dynamically, and its `@solved` event stores the token. The checks attach unconditionally because the endpoint is always guarded by `humanChallengeGate`.
- **Template**: a `FormCard` containing a `v-text-field` for the email and the human-check components. An `InlineErrorAlert` in the `#after-submit` slot shows the blocking error. The card's back link goes to the `Login` route through `routerLinkI18n`.
- **Test hooks**: `data-test="password-reset-email"` and `data-test="password-reset-request-error"`.

## Relationships
- `src/modules/account/stores/auth.ts`: supplies `useAccountAuthStore().requestPasswordReset`, which sends the reset email.
- `src/infrastructure/utils/logger.ts`: this file does not use it directly.
- `src/modules/account/tests/password-reset-request-view.spec.ts`: the spec for this view.
- `src/modules/account/views/TwoFactorChallenge.vue`: a sibling view in the same module. The file shows no direct interaction with it.

## Notes
- Field errors appear only when `showErrors` is true; otherwise `fieldErrorProps` gets an empty array.
- The `eslint-disable` on `formElement` works around TypeScript-ESLint failing to resolve the `FormCard` instance type.
- `form.value.email!` is a non-null assertion; the `{ email: '' }` initial value and schema validation run before the handler.
