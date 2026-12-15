---
source: src/modules/products/translations-body.ts
source_sha256: 9027b35b7dee91b35f8c2b3d52d5cfa1dc85a091a5c8778ce89b5619140ba4be
context_sha256: 8eca071d2d85dae7850ee1b1803833919cc049b9d1811f6590953f99c87602e1
generated_at: 2026-12-14T12:32:03.139552+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/translations-body.ts

## Purpose
Converts a product's translations between the form's shape and the API's wire shape. The form keeps one map with a tab per language (default language first). The API instead puts the default language in the product's top-level `title`/`description` and sends only the other languages in `translations`. The file also handles the one place a blank field is spelled differently: it is left out on create and sent as `null` on PATCH (RFC 7396, the only way to clear a field).

## Key elements
- `toFormTranslations(source, translations, fallbackLocale)`: builds the form map for a loaded product. It puts the stored default-language `source` under the `fallbackLocale` key (if present) and spreads the other languages' rows after it.
- `toCreateFields(translations, fallbackLocale)`: builds the `POST /products` body fields.
  - Returns `title`, a `description` only when not blank, and `translations` for the non-default locales.
  - Drops any locale whose entry is `null`.
  - Omits blank descriptions inside each locale.
- `toPatchFields(translations, fallbackLocale)`: builds the `PATCH /products/{id}` body fields.
  - Returns `title`, `description` and `translations`.
  - A blank description becomes `null`, at the top level and in each locale.
  - A locale entry that is `null` stays `null`, which deletes that locale.
- `defaultFields` (private): pulls the default-language slot out as `{ title, description }`. The title falls back to `''` if the slot is missing.
- `isBlank` (private): true for an `undefined`, empty or whitespace-only description.

## Relationships
- Imports `ProductTranslationFields`, `ProductTranslationsPatch` and `ProductTranslationsWrite` from `@types`.
- `src/modules/products/views/ProductCreate.vue` and `src/modules/products/views/ProductEdit.vue` are neighbors in the graph. Their roles fit the create and edit flows, which would use the create/patch builders, and the edit view would use `toFormTranslations` to load a product. The file itself doesn't show how they call it.
- `src/modules/products/tests/translations-body.spec.ts` is the spec for this module.
- `src/modules/products/index.ts` is the module's entry point and is a graph neighbor of this file. The file doesn't show whether it re-exports these functions.

## Notes
- The contract refuses `''` everywhere, so descriptions are only ever omitted (create) or `null` (patch). Titles are passed through as-is.
- A whitespace-only description counts as blank.
- The default-language title becomes `''` if its slot is missing, so the caller has to make sure that slot exists.
- On create, a `null` locale is dropped because there is nothing to delete yet. On patch, it is kept as `null` to delete the locale.
- Both builders drop the default locale from `translations`, because it travels as the top-level fields.
