---
source: src/modules/shop/tests/shop-accessibility-statement.spec.ts
source_sha256: 5f87ccd28d707aa8af02d5d47e1aa12e12900a1e939e90d15b91db4bbc92414c
context_sha256: 70f32f44c1c1613c7e9038518d0be9a731b3510f280a0801c549957ae912fe1d
generated_at: 2026-12-14T12:45:14.812853+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/tests/shop-accessibility-statement.spec.ts

## Purpose
Vitest unit test for the `ShopAccessibilityStatement` component, which is the shop's item in the Terms page's red box. That item is the accessibility statement the operator must write, with the lines it must cover and the exemption. The test checks that the component renders this content in each supported language.

## Key elements
- `wireModulesIntoCore()`: called once at module load, before the tests, to wire the modules into the core.
- `describe('ShopAccessibilityStatement')` contains one parameterized test, `it.each(['en', 'it'])`. It runs once per locale.
  - Loads the locale with `loadLocale(locale)`, then sets `i18n.global.locale.value`.
  - Mounts the component with the `vuetify` and `i18n` plugins.
  - Gets the `[data-test="terms-accessibility"]` section.
  - Asserts the section has at least one `<li>`.
  - Asserts the section text contains the translation of the `terms-accessibility.exemption` i18n key.

## Relationships
- `src/modules/shop/components/ShopAccessibilityStatement.vue`: the component under test. It must render an element with `data-test="terms-accessibility"` that contains a list of items and the exemption text.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`, imported by relative path with a `.ts` extension. The test calls it for setup.
- `@/i18n` and `@/ui/vuetify`: supply the i18n instance, `loadLocale`, and the Vuetify plugin for mounting.

## Notes
- The test asserts the exemption text through the i18n key rather than a hard-coded string. It does not check the exact content of the list items, only that some exist.
- Locales covered: `en` and `it`. Adding a language means extending the `it.each` array.
