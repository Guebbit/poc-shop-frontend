---
source: src/modules/inventory/tests/preorder-rows.spec.ts
generated_at: 2026-12-14T11:20:09.907363+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/preorder-rows.spec.ts

## Purpose
Vitest spec for `preorderRows`, the function that builds the preorder board's rows. It joins the allowance reads (levels) and the units-by-state reads (summaries) into one row per product, leaves a missing half absent rather than zero, and sorts the worst products first.

## Key elements
- `describe('preorderRows')` holds five cases:
  - **Both reads present:** one row `{ productId, title, releaseDate, level, summary }`, with `title` and `releaseDate` taken from the level.
  - **Allowance only:** the row is kept and `summary` is asserted with `toBeUndefined`.
  - **Sales only:** the row is kept. `level` and `releaseDate` are asserted with `toBeUndefined`, and `title` comes from the summary (the name from the product's first order).
  - **Title precedence:** when both reads exist, the live level title wins over the summary's frozen title.
  - **Ordering:** the most `late` units come first, then the most outstanding (`backordered`), then name. The test expects `['d', 'a', 'b', 'c']`. `d` has `late: 2`. `a` has `backordered: 9`. `b` and `c` tie on `backordered: 1` and sort by title (Bravo, Charlie).

## Relationships
- Imports `preorderRows` from `../domain`, the barrel at `src/modules/inventory/domain/index.ts`. The implementation lives in `src/modules/inventory/domain/preorder-rows.ts`.
- Uses `aPreorderLevel` from `src/modules/inventory/tests/inventory-fixtures.ts` to build allowance inputs.
- Also imports `aPreorderSummary` from `@/modules/delivery/tests/delivery-fixtures.ts`, so the summary shape comes from the delivery module.

## Notes
- The tests call `preorderRows(levels, summaries)` with levels first and summaries second.
- The ordering test does not set `late` on the levels. Only product `d` has a summary, so the other rows have no `summary`. The test relies on rows without a summary sorting after `d`, and on `backordered` breaking ties among them.
