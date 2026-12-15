---
source: src/modules/users/tests/schemas.spec.ts
source_sha256: 8f4a87366d20df6efa614da98a3ca3efa2fd031a31379b34a6b9a7e167cd2955
context_sha256: 6c3c8b18c7070e01e18dea8542648f343efc951279527b91ea76456bd2c9d9b2
generated_at: 2026-12-14T13:08:45.610074+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/schemas.spec.ts

## Purpose
Vitest unit tests for the user form's validation rules in `src/modules/users/schemas.ts` (email, username, password). Length bounds are imported from `@api/schemas` rather than hard-coded, so a contract change moves the tests with the form. The file's header says error message text belongs to a separate spec (`schemas-i18n.spec.ts`), so this file covers only the rules.

## Key elements
- `validUser` — a minimal passing payload (`email: 'a@example.com'`, username of `signupBodyUsernameMin` chars). Tests vary one field away from it.
- `describe('usersPasswordSchema')`:
  - Boundary tests for min and max length: exactly the bound passes, one past it fails.
  - Parameterized test that all-lowercase, all-digit and passphrase passwords are accepted. There are no composition rules (NIST SP 800-63B-4), only length.
- `describe('usersSchema')`:
  - Accepts a minimal valid user.
  - Rejects malformed emails (`not-an-email`, `a@`, `@example.com`, empty, and one containing a space).
  - Username minimum boundary test.
  - `id`, `imageUrl`, `admin`, `active`, `createdAt` and `updatedAt` accept both `null` and `undefined` (`nullish`).
  - An empty `imageUrl` is rejected, and `null` is the only way to clear it.
  - `phone` and `website` accept `undefined` but reject `null` (optional, not nullable).
  - `email` and `username` are required.
- `describe('usersSchema username bound')` — rejects a username longer than `createUserBodyUsernameMax`.

## Relationships
- Imports `usersPasswordSchema` and `usersSchema` from `../schemas` (`src/modules/users/schemas.ts`), the only code under test.
- Imports the bound constants `signupBodyPasswordMin`, `signupBodyPasswordMax`, `signupBodyUsernameMin` and `createUserBodyUsernameMax` from `@api/schemas`.

## Notes
- `nullish` is used instead of `optional` because the API returns `null` for unset fields. A schema accepting only `undefined` would reject its own GET response.
- The username minimum uses the signup contract constant (`signupBodyUsernameMin`), but the maximum uses the create-user one (`createUserBodyUsernameMax`).
- Assertions check only `.success`, not error contents.
