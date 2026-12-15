---
source: src/modules/products/tests/translations-body.spec.ts
source_sha256: bc534d11f7762b0cd184f779b617eff8916dab936aa3c26d77a31ccfb81f9177
context_sha256: a7142f4df5b32a23b61cdbb84882b56c93a261402f2a9a86a71fe37edd1d986c
generated_at: 2026-12-14T12:31:02.405315+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/translations-body.spec.ts

## Purpose
Vitest spec for the form ↔ wire conversion of a product's translatable text. It pins down how the default language sits at the top level of a request body, how other languages go under `translations`, and how a blank field is written differently for create (left out) and PATCH (`null`).

## Key elements
- **`toFormTranslations` tests**
  - Stored default text (`title`, `description`) is placed under the default language tag, next to the other languages.
  - When the source is `undefined`, no default-language entry is created and only the other languages are returned.
- **`toCreateFields` tests**
  - The default language is flattened to top-level `title`/`description`. The other languages go into `translations`.
  - Blank descriptions (`''` or whitespace-only) are omitted, at both levels.
  - A `null` locale is dropped.
  - The default language never appears inside `translations`, which is `{}` when there are no other languages.
- **`toPatchFields` tests**
  - A cleared description is sent as `null`, never `''`, at both the top level and inside each translation.
  - A non-empty description is kept as written.
  - A `null` locale is kept in `translations` as the delete signal. The default language is never sent there.
  - A missing default description becomes `description: null`.

## Relationships
Tests the three exports of `src/modules/products/translations-body.ts` (`toFormTranslations`, `toCreateFields`, `toPatchFields`). It imports only those and Vitest.

## Notes
- Each function takes the default language tag as an argument. All tests use `'en'`.
- Create and PATCH treat blank values and `null` locales differently, and the tests record that: a locale that doesn't exist yet has nothing to delete on create, but on PATCH `null` removes it.
