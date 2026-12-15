---
source: src/modules/users/schemas.ts
source_sha256: aa6c464c27f26c710711504f4143709a012e71116898898d0b1715479baf70eb
context_sha256: aefbd56ade870f9afd06c6e7204c60f8ba216896956c56370b613324782d912a
generated_at: 2026-12-14T13:06:22.263212+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/schemas.ts

## Purpose
Defines the Zod validation schemas for the user forms (create/edit). Error messages are i18n thunks (`error: () => translate(...)`), so they are resolved when a value is parsed, not when the schema is defined. This means a language change is picked up without rebuilding the schemas. Length limits come from the generated API contract (`@api/schemas`).

## Key elements
- `usersPasswordSchema` (exported): a string schema bounded only by `signupBodyPasswordMin` and `signupBodyPasswordMax`. It has no composition rules.
- `usersSchema` (exported): the object schema for a whole user form.
  - `email` and `username` are required.
  - `id`, `role`, `active`, `createdAt` and `updatedAt` are nullish.
  - `phone` and `website` are optional strings.
  - `imageUrl` is `string.min(1)` and nullish.
- `usersEmailSchema` (module-private): `z.email()` plus a max length of `createUserBodyEmailMax`.
- `usersUsernameSchema` (module-private): a string with a min length of `signupBodyUsernameMin` and a max length of `createUserBodyUsernameMax`.

## Relationships
- Imports `translate` from `@/i18n` for all error messages. The i18n keys are in the `users-form.*` namespace.
- Imports the length constants (`createUserBody*`, `signupBody*`) from `@api/schemas`, so the limits track the API contract.
- Neighbors:
  - `UserCreate.vue` and `UserEdit.vue` are the form views in the same module. They sit next to this file in the dependency graph, so they are the likely consumers.
  - `index.ts` is the module entry point.
  - `schemas.spec.ts`, `schemas-i18n.spec.ts` and `schemas.property.spec.ts` are the tests. They sit next to this file in the graph, and their names suggest they cover general behavior, i18n messages and property-based checks.

## Notes
- The username minimum comes from the signup contract (`signupBodyUsernameMin`), while the maximum comes from the create-user contract (`createUserBodyUsernameMax`). The password limits are both signup constants.
- The password schema deliberately has no composition rules, following NIST SP 800-63B-4. The file's comments say the server's breached-password check is what keeps weak passwords out, and the client mirrors it only as a non-blocking hint. That hint is not implemented in this file.
- `imageUrl`: `null` clears the image, and `''` is rejected because the contract requires `minLength: 1`.
- `usersPasswordSchema` is not part of `usersSchema`, so it has to be applied separately.
