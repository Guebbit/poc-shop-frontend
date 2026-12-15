---
source: src/modules/products/tests/shelf-state.spec.ts
source_sha256: a493f9f55eee75c2a01d3c0ffe180a8f418fde739c666717cfadcc16f3acb01b
context_sha256: 8c255558425dbf92cecdd402e82d228cf6d865bf678cb1eea36ac3ed24edb19a
generated_at: 2026-12-14T12:30:27.009106+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/shelf-state.spec.ts

## Purpose
Vitest spec for `shelfStateOf`, the shared ranking that the product card, product page and add-to-cart button use to decide a product's shelf state. It pins the precedence rules: off sale outranks server availability, a missing `purchasable` flag counts as on sale, and unloaded availability yields no state rather than a guess.

## Key elements
- `NOW`: a fixed clock (`2027-03-15T12:00:00Z`) passed to every call, so release-date checks are deterministic.
- Table test (`it.each`) mapping `purchasable` and `availability` to an expected state. It covers `in-stock`, `out-of-stock`, `preorder`, `backorder` and `off-sale`. Off sale wins over every availability.
- Low-stock tests:
  - An in-stock product with `quantityAvailable` below `LOW_STOCK_THRESHOLD` (including 1) reads `low-stock`.
  - A quantity at the threshold, or no quantity at all, reads `in-stock`.
  - Off sale and sold out both outrank a low quantity.
- Unloaded availability tests:
  - Availability `undefined` gives `undefined` for a product on sale.
  - It still gives `off-sale` when `purchasable` is `false`.
- `preorders full` block, using a sold-out availability:
  - A `releaseDate` still ahead of `NOW` reads `preorders-full`.
  - The comparison is on the instant, not the day. On the same UTC day, 18:00Z reads `preorders-full` and 06:00Z reads `out-of-stock`.
  - No release date reads `out-of-stock`.
  - Off sale still reads `off-sale` despite a future release date.
  - A future release date on a `preorder` availability stays `preorder`.

## Relationships
- Imports `shelfStateOf` and `LOW_STOCK_THRESHOLD` from `../domain` (`src/modules/products/domain/index.ts`). That barrel re-exports them from `src/modules/products/domain/shelf-state.ts`, which holds the implementation under test.
- Calls `shelfStateOf(product, availability, now)`. `product` carries `purchasable` and `releaseDate`. `availability` carries `availability` and `quantityAvailable`.

## Notes
- The low-stock boundary is written relative to `LOW_STOCK_THRESHOLD`, so the tests follow the constant if its value changes.
- The spec doesn't cover `backorder` combined with a release date or low quantity, or a `preorder` with a low `quantityAvailable`.
