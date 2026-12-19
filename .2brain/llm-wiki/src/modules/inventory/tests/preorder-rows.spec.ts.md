---
source: src/modules/inventory/tests/preorder-rows.spec.ts
generated_at: 2026-12-19T11:26:06.902731+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/preorder-rows.spec.ts

## Purpose
Vitest spec for `preorderRows`, the domain function that builds the preorder board. It joins the allowance reads (levels) with the units-by-state reads (summaries). It produces one row per product from either read, leaves a missing half absent (never zero), and sorts the worst products first.

## Key elements
- `describe('preorderRows')` holds five cases:
  - **Both reads:** a product with a level and a summary becomes one row `{ productId, title, releaseDate, level, summary }`. `title` and `releaseDate` come from the level.
  - **Allowance only:** the row is kept and `summary` is checked with `toBeUndefined()`.
  - **Sales only:** the row is kept, `level` and `releaseDate` are checked with `toBeUndefined()`, and the title is the summary's (frozen) title.
  - **Title precedence:** when both reads exist, the live level title wins over the summary title.
  - **Ordering:** the most `late` units come first, then the most `backordered`, then name. In the test, `d` (late 2) sorts before `a` (backordered 9), then `b` and `c` (tied on backordered) sort by title.

## Relationships
- Imports `preorderRows` from `../domain`, the index in `src/modules/inventory/domain/index.ts`. The implementation lives in `src/modules/inventory/domain/preorder-rows.ts`.
- Uses `aPreorderLevel` from `src/modules/inventory/tests/inventory-fixtures.ts` to build level inputs.
- Also imports `aPreorderSummary` from the delivery module's test fixtures (`@/modules/delivery/tests/delivery-fixtures.ts`), which is not one of the listed graph neighbors. The summary side comes from delivery.

## Notes
- The tests call `preorderRows(levels, summaries)` with levels first.
- The tests check absence with `toBeUndefined()`, so a missing half must be absent rather than a zeroed object.
