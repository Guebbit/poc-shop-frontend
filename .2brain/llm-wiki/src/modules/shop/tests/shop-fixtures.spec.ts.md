---
source: src/modules/shop/tests/shop-fixtures.spec.ts
generated_at: 2026-12-19T11:43:58.046491+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/tests/shop-fixtures.spec.ts

## Purpose
A Vitest spec that checks the `aShop` factory from `shop-fixtures.ts`. It confirms the factory builds a valid default shop when called with no override. The header comment says the shop it builds must be one "the generated schema accepts".

## Key elements
- `describe('aShop', ...)`: the test suite for the factory.
- `it('builds a default shop without an override', ...)`: calls `aShop()` with no arguments and asserts that `currency` is truthy.

## Relationships
- Imports `aShop` from `./shop-fixtures.ts` (`src/modules/shop/tests/shop-fixtures.ts`), the only graph neighbor and the file under test. The spec only calls the factory. It doesn't define any fixture data itself.

## Notes
- The test only checks that `currency` is truthy. It doesn't validate the whole shop against the schema, even though the header comment mentions schema acceptance.
- The import path uses the explicit `.ts` extension.
