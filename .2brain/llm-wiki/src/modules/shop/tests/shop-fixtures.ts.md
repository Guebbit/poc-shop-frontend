---
source: src/modules/shop/tests/shop-fixtures.ts
source_sha256: 97bc0079e0e2039c94871b176de65446885e4a06a459a390d420a6303ad0d37b
context_sha256: a72809d1081ca91cf619bf45ffcb466b8d703526d55782d371a69c14a08cc112
generated_at: 2026-12-14T12:45:24.751526+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/tests/shop-fixtures.ts

## Purpose
Provides a typed test-data factory for the `Shop` type. Its output is checked against the generated `GetShopResponse` schema, like every factory in `tests/support/unit/fixtures.ts`. Modules that depend on `shop` can import it.

## Key elements
- `aShop(overrides?: Partial<Shop>): Shop` is the only export. It calls `contractBody<Shop>(GetShopResponse, {...})` with these defaults, then spreads `overrides` last so they win:
  - `currency: 'EUR'` and `minorUnits: 2`
  - `shipToCountries: ['IT']`
  - `returnAddress`: Via Roma 1, Milano, 20100, IT
  - `returnPostagePayer: 'consumer'`
  - `backorderPromiseDays: 30`
  - `timeZone: 'Europe/Rome'`

## Relationships
- `tests/support/unit/orval-fixture-schema.ts` supplies `contractBody`. It validates the object against the `GetShopResponse` schema (imported from `@api/schemas`) and returns it typed as `Shop`.
- `shop-fixtures.spec.ts` and `shop.spec.ts`, in the same `tests` folder, are the neighboring spec files. They sit beside the factory in the dependency graph. The file's content doesn't show how they use it.

## Notes
- `overrides` is a shallow `Partial<Shop>`. Overriding `returnAddress` replaces the whole object, not individual fields.
- The overrides are included in the object passed to `contractBody`, so the schema check applies to them too. The returned shop is described as one that "parses against the generated schema".
- The default is an Italian shop trading in euros and shipping to Italy.
