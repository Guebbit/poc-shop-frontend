---
source: src/modules/products/tests/product-fixtures.ts
source_sha256: 89ff9c0b96b3aaf9ba4cbe53461b78682aad17f4e682afbd1b904cff9e84a6e8
context_sha256: 206a4311a32b423e82732a4a1e82fced39495f6d95301e0f53ab08b58d4128e8
generated_at: 2026-12-14T12:28:15.859056+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-fixtures.ts

## Purpose
Provides a typed test factory for catalogue products. Each product it builds is parsed against the generated `GetProductByIdResponse` schema, so fixtures can't drift from the API contract. It follows the same convention as the factories in `tests/support/unit/fixtures.ts`. Modules that depend on `products` (cart, inventory, stock-alerts, wishlist) can reach it.

## Key elements
- `NO_PRODUCT_ACTIONS`: a `ProductActions` constant with `update`, `delete`, `restore` and `hardDelete` all `false`. It represents what the server sends a guest.
- `aProduct(overrides?)`: returns a valid `Product`.
  - It sets the required fields: `id: 'p1'`, `title: 'Walnut desk'`, `price: '120.00'`, `currency: 'EUR'`, `active: true`, and `actions: NO_PRODUCT_ACTIONS`.
  - It spreads `overrides` (a `Partial<Product>`) over those defaults.
  - It validates the result with `contractBody<Product>(GetProductByIdResponse, product)` and returns that.

## Relationships
- **Imports:** `GetProductByIdResponse` from `@api/schemas` is the schema the fixture is checked against. `contractBody` (from a shared test-support helper) does the schema parsing. `Product` and `ProductActions` come from `@types`.
- **Consumers:** the neighbouring specs in `src/modules/products/tests/` are its graph neighbours. These are the card, create (currency, extras, release date, tax class), edit (locale race, no withdrawal, purchasable, release date, stale record, tax class, translations link), fresh-stock and lines specs. `product-fixtures.spec.ts` sits alongside them. The file doesn't show which of these import which exports.

## Notes
- Because `contractBody` validates the merged object, an override that violates the generated schema will make `aProduct` fail. It won't return an invalid product.
- Defaults cover required fields only. A case that needs any other field must pass it through `overrides`.
- The fixed `id: 'p1'` is the default. Cases that need several distinct products must override it.
