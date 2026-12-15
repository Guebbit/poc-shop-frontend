---
source: src/modules/account/routes.ts
source_sha256: 3b61bd34094e5a4467ebb27c3130bef092b5f64a55358a8eae91b3f04f0f0349
context_sha256: 2df118acfdad861b5f0557b103d0bbe81feb7969b219f8c9e9e4b6f44000cab9
generated_at: 2026-12-14T10:14:58.864054+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/routes.ts

## Purpose

Defines the account module's route table: a single default-exported array of `RouteRecordRaw` that the kernel splices into the app router. Each entry pairs a path with `meta` (a page title i18n key and, where needed, an `access` requirement the route guard reads). Views are lazy-loaded with dynamic `import()`.

## Key elements

- **Default export (`RouteRecordRaw[]`, checked with `satisfies`)**: every route the module contributes.
- **Guest-only routes** (`access: 'guest'`): `Login` (`login`), `Signup` (`signup`), `TwoFactorChallenge` (`login/2fa`), `AccountRestoreChallenge` (`login/restore`), `PasswordResetRequest` (`password-reset`).
- **Authenticated routes** (`access: 'auth'`): `AccountExportDownload` (`account-export`) and `Profile` (`profile`).
- **Public routes** (no `access` set, so they are reachable whether or not the visitor is signed in):
  - `PasswordResetConfirm` (`password-reset/confirm`)
  - `AccountSetup` (`account-setup`): reuses `PasswordResetConfirm.vue` with `props: { mode: 'setup' }`
  - `AccountRestore` (`account-restore`)
  - `VerifyEmailConfirm` (`verify-email/confirm`)
  - `EmailChangeConfirm` (`email-change/confirm`)
  - `EmailChangeUndo` (`email-change/undo`)
  - `OAuthCallback` (`oauth/callback`)
  - the terms page (`terms`)
- **Terms route**: its name comes from `staticPageRouteName('terms')` (from `src/infrastructure/static-pages.ts`). It renders `TermsPage.vue`.
- **`Logout` (`logout`)**: a routeless component whose `beforeRouteEnter` calls `logout()` from `useAccountAuthStore()`. It then resolves to the `Home` route with the current `locale` param, whether the logout succeeds or fails.

## Relationships

- **`src/modules/account/stores/auth.ts`**: `useAccountAuthStore` supplies the `logout` action used by the `Logout` route.
- **`src/modules/account/module.ts`**: not imported here. By the file's own doc, the kernel splices this array into the app router; no further interaction is visible in this file.
- **`src/modules/account/tests/routes.spec.ts`**: the matching spec for this table. Its contents are not visible here.
- **`./views/*.vue`**: each route lazy-loads its view from this directory.

## Notes

- For the mailed-link routes (reset confirm, setup, restore, verify-email, email-change confirm and undo), the token is the credential. They are deliberately public, so a visitor who is already signed in, or who has no session at all, can still open them.
- `oauth/callback` is public because the backend redirect lands an anonymous browser there mid-flow.
- `AccountExportDownload` requires a signed-in user because the API asks for a fresh session before sending the data.
- `Logout` returns a destination from `beforeRouteEnter` rather than calling `next(...)`, because the callback style is deprecated in Vue Router 4 and logs a warning on every hit.
- `Logout` reads `to.params.locale`, so it expects the route to sit under a locale-prefixed parent.
