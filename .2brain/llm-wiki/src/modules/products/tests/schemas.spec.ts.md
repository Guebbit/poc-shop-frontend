---
source: src/modules/products/tests/schemas.spec.ts
source_sha256: f69b724bdd0854fb97105e212a746e8997d6d15987f343614c2800c4b8158209
context_sha256: e92e53843995b2b02a1dba76401e74859e3f8c4cd3afa8224881923672a7752f
generated_at: 2026-12-14T12:30:12.988158+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/schemas.spec.ts

## Purpose
Vitest spec for `productsSchema` in `src/modules/products/schemas.ts`. It pins the validation rules for the product form: the price format and the per-locale `translations` map. Error message wording is not tested here. The file header says that belongs to a separate i18n spec.

## Key elements
- **`validProduct`**: baseline passing payload (`price: '1.00'`, one `en` translation with a title). Tests override one field at a time.
- **`describe('productsSchema')`**: the main suite. It covers:
  - **Required fields**: `price` and `translations` are required. An empty `translations` map is valid, because having no tab open is a form-flow concern and not a schema one.
  - **Price**: it must be a string, not a number. Accepted: `'0'`, `'0.00'`, `'19.90'`, `'1000'`, `'1.500'`, `' 5 '`. Rejected: `'-1'`, `'-0.01'`, `'1e3'`, `'1.5.5'`, `''`, `'abc'`.
  - **Optional fields**: `id`, `active`, `requiresShipping`, `imageUrl`, `createdAt` and `updatedAt` accept both `null` and `undefined` (`nullish`), because the API returns `null` for unset fields. An empty-string `imageUrl` is rejected, and `null` is the only way to clear it. Supplied optional values such as `id` and `active` survive parsing.
- **`describe('translations — one locale slot')`**: covers the locale slot rules.
  - A locale may have a title with or without a description.
  - Every locale is validated independently.
  - A `null` locale is accepted as the delete signal, and the title rule is not applied to it.
  - A non-object, non-null slot is rejected.
  - A failing title's issue path is `['translations', '<locale>', 'title']`, so a component can tell which tab owns the error.
- **`withTitle(length)`**: helper that builds a valid product whose `en` title has the given length.
- **`describe('productsSchema title bound')`**: uses `createProductBodyTranslationsTitleMax` from `@api/schemas`. A title of that length passes and one character more fails.

## Relationships
- Imports `productsSchema` from `../schemas` (`src/modules/products/schemas.ts`), the only unit under test.
- Imports `createProductBodyTranslationsTitleMax` from `@api/schemas`, the API contract. The header says the form must not be looser than that contract. The title maximum is taken from the contract and not hard-coded.

## Notes
- Tests only check `success` and `path`, not message text.
- Price whitespace (`' 5 '`) is accepted by the schema.
