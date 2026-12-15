---
source: src/modules/products/tests/schemas-i18n.spec.ts
source_sha256: eef7fdd4c26ccee7a1419c01f572cff7296e458952b339b58d421ced7cca634a
context_sha256: cbe8c03becf09272022d937264ef3d830fec3fcd656c80b49b1d452c917f6f5f
generated_at: 2026-12-14T12:30:00.567655+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/schemas-i18n.spec.ts

## Purpose
A Vitest spec that cross-checks the products module's Zod schemas against the module's own English and Italian locale dictionaries. It confirms that schema messages resolve through the real vue-i18n instance and change language when the locale changes. The general mechanism, a thunked Zod message re-resolving at parse time, is proven separately in `tests/cross-cutting/schemas-i18n.spec.ts`. This file covers only whether this module's schemas and dictionaries agree, so it sits with the domain.

## Key elements
- `setLocale(locale)`: calls `loadLocale` from `@/i18n`, then awaits `nextTick()` so reactivity settles.
- `messagesOf(schema, value)`: runs `safeParse` and returns the issue messages, or `[]` if there is no error.
- `describe('products schema messages')`:
  - `beforeAll` calls `wireModulesIntoCore()` and sets the locale to `en`.
  - `afterEach` resets the locale to `en`.
- The single test, "resolves in English, then in Italian, from the same schema object":
  - It parses an invalid value (`price: '-1.00'`, empty English `title`) with `productsSchema`.
  - It expects the messages to include `products-form.title-required` from the English dictionary.
  - It then switches to `it` and expects the same schema to produce `products-form.title-required` from the Italian dictionary.

## Relationships
- `src/modules/products/schemas.ts`: provides `productsSchema`, the schema under test.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore()`, which wires the modules into the core before the tests run.

## Notes
- The test deliberately uses the real vue-i18n instance rather than a mocked `t`. A mock would only show that a key was looked up. It would still pass if the message were frozen in the wrong language.
- The same `productsSchema` object is parsed in both locales, so the test fails if messages are resolved once at schema definition time.
- The expected text is read directly from the module's English and Italian locale JSON files, imported by the test.
- The test only asserts the `title-required` key. The module doc describes the intent as covering every key a schema uses, but the test does not do that yet.
- The module doc also says the two languages should resolve to different text. The test does not compare the English and Italian strings with each other. It only checks each language against its own dictionary.
