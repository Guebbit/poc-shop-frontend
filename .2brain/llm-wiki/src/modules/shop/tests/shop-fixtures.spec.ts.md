---
source: src/modules/shop/tests/shop-fixtures.spec.ts
generated_at: 2026-12-14T12:45:19.958582+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/tests/shop-fixtures.spec.ts

## Purpose
A Vitest spec that checks the `aShop` factory from `shop-fixtures.ts`. Its header comment says the factory should build a shop that the generated schema accepts without any override.

## Key elements
- `describe('aShop', ...)`: the test suite for the factory.
- Test `builds a default shop without an override`: calls `aShop()` with no arguments and asserts that `currency` is truthy.

## Relationships
- Imports `aShop` from `./shop-fixtures.ts` (the `src/modules/shop/tests/shop-fixtures.ts` neighbor), the only unit under test.

## Notes
- The only assertion is that `currency` is truthy. The test does not validate the whole object against the schema, even though the header comment mentions schema acceptance.
