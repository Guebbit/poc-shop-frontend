---
source: src/modules/products/availability.ts
source_sha256: 85c3230a1a4a002d8f8e74a98b7e27b049d11dc0d077cc555ed501de5ca8f314
context_sha256: aecd5317d83b3f6f27b74d7cef33482a98a7fa9dff93f98d2672a21e218aec1a
generated_at: 2026-12-14T12:18:47.929785+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/availability.ts

## Purpose
A module-level reactive store holding what shoppers are told about each product's stock. It lives in `products` so views can read availability as a value (badge, stock label, hint), which a slot can't return. It also avoids a dependency cycle: `inventory` owns the backend read and depends on `products`, so `inventory` writes into this store through the `products` barrel. It is kept separate from the product record because details are cached for minutes while availability changes with every sale, and `addRecord` replaces a whole record, which would wipe a merged field.

## Key elements
- `availabilityOf(productId)`: returns the `ProductAvailability` answer. It returns `undefined` while the answer is not loaded, and also when the server left the product out.
- `isLeftOut(productId)`: returns a boolean that is true when the server was asked and returned no answer. The product doesn't exist or this viewer may not see it, such as a hidden product shown to a guest.
- `availabilityAskedAt(productId)`: epoch ms of the last ask, or `undefined` if never asked. The writer uses it to decide whether to ask again.
- `recordAvailability(productId, answer, askedAt)`: stores the answer (`undefined` if left out) and the ask time. Only `inventory` calls it.
- `stockCountOf(productId)`: shelf count for viewers allowed to read stock. It returns `undefined` for everyone else and until the count arrives.
- `recordStockCount(productId, count)`: sets or clears (with `undefined`) a product's shelf count. Only `inventory` calls it.
- `clearAvailability()`: resets both the availability entries and the stock counts.
- Internal state: two `ref` records keyed by product id, `entries` (`{ answer, askedAt }`) and `stockCounts`. Neither is exported.

## Relationships
- Writer: `inventory`, through its `AvailabilityWatcher`, which a product view renders from the `availability-watch` slot. It uses `recordAvailability` and `recordStockCount`.
- Readers named in the header: `products`, `cart`, `stock-alerts`, `wishlist`. Within `products`, the graph neighbors `src/modules/products/components/ProductCard.vue` and `src/modules/products/views/ProductTarget.vue` are related to this file, and the header describes the card and page as consumers.
- `src/modules/products/index.ts`: the barrel through which other modules reach this store.
- Tests: `src/modules/products/tests/availability.spec.ts` covers the store directly. `src/modules/products/tests/product-card.spec.ts`, `src/modules/products/tests/product-edit-release-date.spec.ts` and `src/modules/products/tests/product-view.spec.ts` are also related through the dependency graph.
- Type: imports `ProductAvailability` from `@types`.

## Notes
- "Not loaded" and "left out" both make `availabilityOf` return `undefined`. Use `isLeftOut` to tell them apart.
- `clearAvailability` exists because staff can see hidden products that a guest cannot, so state must be dropped when the viewer changes.
- Writes are meant to come only from `inventory`. The file doesn't enforce this; it is a convention.
