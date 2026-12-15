---
source: src/modules/inventory/tests/inventory-fixtures.ts
source_sha256: 8771eebc8d4a9dd8e708139b17e40c226468706a07eb339727f651dc7c103fce
context_sha256: 900b5d17f71cce76a68efc219f36bc8c58980b93cd6f6048b48801de0e5a0be9
generated_at: 2026-12-14T11:19:18.505937+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/inventory-fixtures.ts

## Purpose
Provides typed test-data factories for the inventory module's specs: a stock-board row (`InventoryLevel`) and a preorder allowance row (`PreorderLevel`). Each factory builds a default object, merges in caller overrides, and validates the result against the generated API response schema. Test data therefore can't drift from the API contract.

## Key elements
- `aLevel(overrides?)` returns an `InventoryLevel`. The defaults are product `p1` ("Walnut desk") with `onHand: 10`, `reserved: 2`, `available: 8`, `backorderLimit: 0` and `backordered: 0`. Validation uses `GetInventoryLevelResponse`.
- `aPreorderLevel(overrides?)` returns a `PreorderLevel`. The defaults are product `p1` ("Walnut desk"), `releaseDate: '2027-03-15'`, `backorderLimit: 10`, `backordered: 4`, `held: 1`, `paid: 3`, `left: 6` and `ordered: 7`. Validation uses the element schema of `ListPreorderLevelsResponse.shape.items`.

Both take a `Partial<>` of their type, so a case only specifies the fields it cares about.

## Relationships
- Imports `contractBody` from `tests/support/unit/orval-fixture-schema.ts`. It does the schema parsing and typing for both factories.
- Imports `GetInventoryLevelResponse` and `ListPreorderLevelsResponse` from `@api/schemas`, and the `InventoryLevel` and `PreorderLevel` types from `@types`.
- The sibling specs are the consumers, as graph neighbors: `availability-watcher.spec.ts`, `backorder-limit-dialog.spec.ts`, `preorder-products-table.spec.ts`, `preorder-rows.spec.ts`, `stock-board.spec.ts` and `use-stock-count.spec.ts`.

## Notes
- The header says these factories follow the same pattern as those in `tests/support/unit/fixtures.ts`.
- The overrides are spread last and then checked against the schema. A case that sets inconsistent values (for example `available` not matching `onHand` and `reserved`) is only caught if the generated schema rejects it. The factories don't enforce the arithmetic themselves.
- The preorder defaults describe four outstanding items: one held (unpaid) and three paid.
- The import of `orval-fixture-schema.ts` uses a relative path with a `.ts` extension, unlike the aliased `@api` and `@types` imports.
