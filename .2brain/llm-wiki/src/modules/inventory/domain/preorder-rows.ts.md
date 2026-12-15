---
source: src/modules/inventory/domain/preorder-rows.ts
source_sha256: deade12309a4b0834aacddd069ac3e100e7ed150702e348f4717cb3881fee482
context_sha256: 6523d60abe3fe02dd1277f9aa93125b35061f8225e7edb45f239efa0e7ed098b
generated_at: 2026-12-14T11:16:37.526740+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/domain/preorder-rows.ts

## Purpose
Builds the rows for the preorder board's product table. The table joins two separate reads by product: the allowance (`PreorderLevel`, from `inventory`) and the units by state (`PreorderProductSummary`, from `delivery`). Either read can lack a product the other has, so the table lists the union. A missing half stays absent (`undefined`) and is never treated as zero.

## Key elements
- **`PreorderRow`** is the interface for one table row. It has the fields `productId`, `title`, and optional `releaseDate`, `level` and `summary`.
  - `title` comes from the allowance when there is one, because it is live. Otherwise it comes from the summary, which is frozen.
  - `releaseDate` comes from the allowance only, so it is absent when the product has no allowance row.
  - `level` is absent when the product has only sales.
  - `summary` is absent when nothing was ever sold.
- **`preorderRows(levels, summaries)`** returns a `PreorderRow[]`, with one row per product.
  1. It seeds a `Map` keyed by `productId` from the levels.
  2. It merges each summary into the matching row, or creates a summary-only row if none exists.
  3. It sorts the result worst first, using three keys in order:
     - `summary.late`, descending.
     - `level.backordered`, descending.
     - `title`, using `localeCompare`.

## Relationships
- `src/modules/inventory/components/PreorderProductsTable.vue` is the table component for the preorder board. The module doc describes this table as the consumer of these rows.
- `src/modules/inventory/domain/index.ts` is the domain barrel for the module.
- `src/modules/inventory/tests/preorder-rows.spec.ts` is the spec file for this function.
- It imports `PreorderLevel`, `PreorderProductSummary` and `ReleaseDate` types from `@types`.

## Notes
- The code sorts on `level.backordered`, but the JSDoc calls this key "units outstanding".
- Missing `late` or `backordered` values count as 0 for sorting only. The row itself keeps `summary` or `level` as `undefined`.
- If a product appears more than once in `levels`, the last entry wins, because the `Map` is keyed by `productId`. The same holds for repeated entries in `summaries`.
- It uses `toSorted`, so the input arrays are not mutated and the runtime must support ES2023.
