---
source: src/modules/account/schemas.ts
source_sha256: 8cfe6a2878b449935027d45fad6afdddbe2028eb1fe4d57319e4193f18d06470
context_sha256: 9dd45e2c848d54dca6dffe46b2c43cae0ecff62f4cc04d021ac02bd071c8058c
generated_at: 2026-12-14T10:15:06.668368+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/schemas.ts

## Purpose
Zod validation schemas for the account forms (login, signup, password reset). Error messages are i18n thunks, resolved through `translate` at parse time. Every length bound comes from generated contract constants in `@api/schemas`, so a contract change reaches these forms by running `npm run gen:api`, with no edits here.

## Key elements
- `loginPasswordSchema`: string with min `loginBodyPasswordMin` (error `users-form.password-required`) and max `loginBodyPasswordMax` (error `users-form.password-max`).
- `signupPasswordConfirmSchema`: string with min `signupBodyPasswordConfirmMin` (error `users-form.password-confirm-required`).
- `resetPasswordConfirmSchema`: string with min `confirmPasswordResetBodyPasswordConfirmMin` (error `users-form.password-confirm-required`).

## Relationships
- Imports `translate` from `@/i18n` and the length constants from `@api/schemas`.
- Consumed by the views `Login.vue`, `PasswordResetConfirm.vue` and `Signup.vue`, which are its graph neighbors. The login schema fits the login form, and the two confirm schemas fit the signup and reset forms.
- `src/modules/account/tests/schemas.spec.ts` covers these schemas.

## Notes
- Do not hardcode numeric bounds here. Use the generated constants.
- The confirm schemas only enforce a minimum length. The comments say that equality with the first password field is handled by each form's own refine, not here.
- Messages use the `{ error: () => translate(...) }` thunk form, so they are evaluated on each parse and reflect the current locale.
