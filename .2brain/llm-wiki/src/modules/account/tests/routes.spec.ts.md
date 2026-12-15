---
source: src/modules/account/tests/routes.spec.ts
source_sha256: e4c9838a168570e5d83788327bc1a77841e95f738fac95f014a02cd9d08a4e0f
context_sha256: c6d7af94bcf71b7e5366a18698efd86c36e567dae2c8fd3f47e49be0e469b5cb
generated_at: 2026-12-14T10:30:28.036473+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/routes.spec.ts

## Purpose
A Vitest spec that pins the `meta.access` value declared by every route in the account module. It asserts against the module's raw route records (`../routes`) rather than a resolved router, so it needs no locale prefix or the rest of the app. Expected values are written out literally, because a route that silently loses `meta.access` looks the same as a public one.

## Key elements
- `byName(name)`: helper that finds a route in the imported `routes` array by its `name`. It returns `RouteRecordRaw | undefined`.
- `it.each` table in `describe('account route access')`: for each of 16 route names, it asserts the route exists and that `meta.access` strictly equals the expected value.
  - `'guest'`: `Login`, `Signup`, `TwoFactorChallenge`, `AccountRestoreChallenge`, `PasswordResetRequest`.
  - `'auth'`: `AccountExportDownload`, `Profile`.
  - `undefined` (no access declared): `PasswordResetConfirm`, `AccountSetup`, `AccountRestore`, `VerifyEmailConfirm`, `EmailChangeConfirm`, `EmailChangeUndo`, `OAuthCallback`, `StaticTerms`, `Logout`.
- Completeness test, `'declares no route this file does not know about'`: compares the sorted list of all route names in `routes` with a sorted hard-coded list. A new route added without an access decision makes it fail.

## Relationships
- Imports the default `routes` export from `src/modules/account/routes.ts`, which is the only thing under test.
- The header comment says a separate router spec proves enforcement is attached. This file only proves the declarations exist.

## Notes
- Both the table and the name list are written out by hand and not derived from `routes`. Adding a route means updating both.
- `undefined` is an asserted expectation, not a skip. It means the route must declare no `meta.access`.
- The completeness test uses `toSorted()`, so it needs a runtime with ES2023 array methods.
