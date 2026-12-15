---
source: src/modules/account/tests/profile-permissions.spec.ts
source_sha256: bb378dcb29f655601f35e02ae1cb143d6b1be0d943026a4b0eaa1195a67c22c8
context_sha256: 12a6452c6ecacccb219e3fae48e219365a3f0354734ba2a8a776696d3d3c3bd9
generated_at: 2026-12-14T10:28:27.667990+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-permissions.spec.ts

## Purpose
Vitest spec for the `ProfilePermissions` card. It checks that the card lists the rules the server published, one row per subject. A subject worded by its owning module is shown in words. A subject nobody worded is shown as the contract spells it. The spec also covers when the installation (platform) group appears and the staff second-factor notice.

## Key elements
- `mountCard()`: mounts `ProfilePermissions` with the `vuetify` and `i18n` plugins, over whatever the session store currently holds.
- `beforeEach`: creates and activates a fresh Pinia and awaits `loadLocale('en')`.
- Test cases, all driven by `useSessionStore().setAbilities(...)`:
  - **Rows:** `Note` and `User` rows appear in order, with `data-subject` set. They read "Notes: read, edit" and "Accounts: read (your own only)". The `User` rule has a `{ userId: 'u1' }` condition, which produces "your own only".
  - **Unworded subject:** `Unworded` shows as "Unworded: read".
  - **Platform group:** `permissions-platform` is absent when there are only tenant rules. It is present when `platform` rules exist, such as `ObservabilitySnapshot`.
  - **Second factor:** `secondFactorRequired: true` shows `permissions-second-factor` containing "authenticator app".
  - **Empty account:** with no rules, `profile-permissions` is not rendered.
- Selectors used: `data-test=permission-row`, `permissions-tenant`, `permissions-platform`, `permissions-second-factor`, `profile-permissions`, plus `dt`/`dd` elements inside each row.

## Relationships
- Tests `src/modules/account/components/ProfilePermissions.vue`, which it imports and mounts. Its rendered output is asserted through the `data-test` hooks above.
- Calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` at module load. This presumably makes the modules' subject wording available to the card. The file doesn't show its internals.

## Notes
- The wording "Notes" and "Accounts" comes from the modules wired in by `wireModulesIntoCore()`, and the locale is fixed to English. The expected strings assume both.
- Each test sets session abilities before mounting, because the card reads the session at mount time. The last test deliberately sets none.
