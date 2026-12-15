---
source: src/modules/account/index.ts
source_sha256: f3d6dd28c224973f15725052a24e62483075d4d1c5359b886b7a8e9b6eea3381
context_sha256: e5c4e1db8cb1ff1397275fbf3482028cb8ccc6daebd0a2c3437459f34eeef8c6
generated_at: 2026-12-14T10:14:09.620844+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/index.ts

## Purpose
Public barrel for the `account` module. It re-exports everything sibling modules are allowed to import: stores, composables, components, and the email-verification helpers. Other modules should import from here rather than from internal paths.

## Key elements
- **Stores** (`export *`): `auth`, `credential`, `deletion-restore`, `oauth-links`, `oauth-providers`, `profile`, `sessions`, `two-factor`, `reauth`.
- **Composables** (`export *`): `use-countdown`, `use-method-label`, `use-password-breach-check`, `use-password-strength`, `use-post-login-redirect`.
- **Email verification** (`export *` from `./email-verification`).
- **Profile and settings components** (re-exported as named exports): `ProfileAvatar`, `ProfileConnectedAccounts`, `ProfileDeleteAccount`, `ProfileExportData`, `ProfilePasswordChange`, `ProfileSessions`, `ProfileTwoFactor`.
- **Auth and credential components**: `LinkTokenConfirmCard`, `OAuthButtons`, `PasswordStrengthMeter`, `TermsAcceptanceCheckbox`, `TwoFactorBackupCodes`, `TwoFactorEnroll`.
- **App-shell components**: `AccountStorageRows`, `AppStaffEnrollmentBanner`, `AppVerificationBanner`, `IdleSessionDialog`, `ReauthDialog`.

## Relationships
- Each `.vue` component listed in the neighbors is re-exported here as a named export, using `export { default as X }`. This covers `AccountStorageRows`, `AppStaffEnrollmentBanner`, `AppVerificationBanner`, `IdleSessionDialog`, `LinkTokenConfirmCard`, `OAuthButtons`, `PasswordStrengthMeter`, `ProfileAvatar`, `ProfileConnectedAccounts`, `ProfileDeleteAccount`, `ProfileExportData`, `ProfilePasswordChange`, `ProfileSessions`, `ProfileTwoFactor` and `ReauthDialog`.
- `TermsAcceptanceCheckbox`, `TwoFactorBackupCodes` and `TwoFactorEnroll` are also re-exported from `./components/`.
- The file also re-exports from `./stores/*`, `./composables/*` and `./email-verification`.

## Notes
- Unused exports are intentional. The header says an unused export costs nothing, while a missing one makes the next author copy the logic.
- Deliberately **not** exported: views, routes, the manifest, `response-schemas.ts` and locales. `schemas.ts` is also kept out unless a sibling imports it, because it pulls the generated Zod contract into the entry chunk, which is budgeted by a test.
- Because most exports use `export *`, any new export added to those store, composable or `email-verification` files becomes public automatically.
