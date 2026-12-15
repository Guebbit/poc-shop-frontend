---
source: src/modules/products/domain/shelf-state.ts
source_sha256: edc49b9b34d335f5a53672b470611b44f54b41705f57819f67b3e262afe3284b
context_sha256: e240c063c0daaa365c5508925e82fdc019a99e13ee66f5a51f6d00e5d76df541
generated_at: 2026-12-14T12:20:26.058601+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/domain/shelf-state.ts

## Purpose
Collapses a product's `purchasable` flag, release date and server-reported availability into a single `ShelfState` value. This gives every surface (card, product page, add-to-cart button) the same answer about what to tell the shopper. The logic is pure: it never reads stock counts directly beyond `quantityAvailable`, and the clock is passed in.

## Key elements
- `LOW_STOCK_THRESHOLD` (= 5): below this many units, an in-stock product is `low-stock`. It is a frontend constant because the server provides the quantity but no "low" definition.
- `ShelfState`: union of `'off-sale' | 'preorder' | 'backorder' | 'out-of-stock' | 'preorders-full' | 'low-stock' | 'in-stock'`.
- `shelfStateOf(product, availability, now)`: returns the `ShelfState`, or `undefined` while availability is unknown or unrecognized.
  - `purchasable === false` returns `off-sale`. This takes priority over everything else. An absent `purchasable` counts as on sale.
  - `in_stock` returns `low-stock` if `quantityAvailable` is defined and below the threshold. Otherwise it returns `in-stock`. An absent quantity means no limit.
  - `preorder` and `backorder` map straight through.
  - `out_of_stock` returns `preorders-full` if `releaseDate` is after `now`. Otherwise it returns `out-of-stock`.

## Relationships
- Consumed by `src/modules/products/components/ProductCard.vue` and `src/modules/products/views/ProductTarget.vue` (the product page view). The module doc says it exists so the card, product page and add-to-cart button agree.
- Covered by `src/modules/products/tests/shelf-state.spec.ts`.
- Takes `Product` and `ProductAvailability` types from `@types`. The availability input is the response of `GET /products/{id}/availability`.

## Notes
- The server also reports `out_of_stock` for non-purchasable products. `off-sale` is only distinguishable through the product details' `purchasable` flag, which is why that check runs first.
- `releaseDate` is compared as an instant against `now`, like the backend's `isPreorder`. It is not compared as a shop-time-zone date.
- Pass `now` in explicitly; the function never reads the system clock, so tests can pin it.
