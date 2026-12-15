---
source: src/modules/products/schemas.ts
source_sha256: 33b0ab7b809e9b4c9fb7eca4b5de6c2e8cbce9fdcfce70c81a2eccbb9ecc372d
context_sha256: fda78a25c2eda397b1dfdcfc1d65a9b617d4b60433c34af43a264bbcd83ab0d0
generated_at: 2026-12-14T12:21:36.758163+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/schemas.ts

## Purpose
Zod schemas for the product create/edit forms. They are built from the API contract's own constraints (title/description max lengths, the price regex), so the form can't validate more loosely than the server. Translatable fields live in a per-locale `translations` map, and the schema is shaped so error paths identify the locale.

## Key elements
- `productsSchema` (exported): validates the whole product form.
  - `price` is required.
  - `translations` is validated per locale.
  - `id`, `active`, `purchasable`, `releaseDate`, `allowBackorder`, `restockDate`, `requiresShipping`, `noWithdrawal`, `weight`, `categories`, `tags`, `createdAt` and `updatedAt` are optional or nullable.
  - `imageUrl` is `min(1)` and nullish: `null` clears the image, and `''` is rejected.
- `productTranslationsSchema` (exported): `z.record(z.string(), slot)`, keyed by BCP 47 locale tag.
- `productTranslationSlotSchema` (internal): the translation fields object, or `null`. `null` means "delete this language" and skips title/description validation.
- `productTranslationFieldsSchema` (internal): a required `title` plus an optional `description`.
  - `description` uses `.optional()`, not `.nullish()`, because the write contract has no `null` arm for it.
- `productsTitleSchema` (internal): a string of at least 1 character and at most `createProductBodyTranslationsTitleMax`.
- `productsPriceSchema` (internal): a string that is first normalized with `normalizeAmount(typed, getCurrentLocale())`, then piped into a regex check against `createProductBodyPriceRegExp`. This lets locale-formatted input such as `41,50` pass.

## Relationships
- `src/modules/products/views/ProductCreate.vue` and `src/modules/products/views/ProductEdit.vue` run `safeParse` on these schemas. They group the resulting Zod issues by `path[1]` (the locale) to decide which language tab gets an error badge.
- `src/modules/products/tests/schemas.spec.ts` and `src/modules/products/tests/schemas-i18n.spec.ts` are the specs for the schemas and their localized messages.
- It also imports `createProductBody*` constants from `@api/schemas` (the generated API contract), plus `translate` and `getCurrentLocale` from `@/i18n`.

## Notes
- Error messages are thunks (`error: () => translate(...)`), so they resolve at parse time and follow the current locale.
- Issue paths are `['translations', <locale>, 'title']`, not a flat `'title'`. The views depend on this shape, so changing it breaks the tab badges.
- `z.record` only validates locales present in the parsed value. A locale with no tab contributes no issues.
- An absent key in the translations map means "leave alone". That needs no schema arm.
- The price schema only checks the format. The allowed decimal places for the currency are left to the server.
