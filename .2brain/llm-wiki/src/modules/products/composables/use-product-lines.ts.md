---
source: src/modules/products/composables/use-product-lines.ts
generated_at: 2026-12-14T12:19:19.396877+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/composables/use-product-lines.ts

## Purpose
A Vue composable that does the product join for lists of id-only lines (cart, wishlist). It batch-loads the product records into the products store and reads each line's product, title, status and label from that store's dictionary. This way a line always shows the same record the product page shows, not a copy held by the line's own module.

## Key elements
- `useProductLines()`: the composable. Call it once in a component's setup. It binds to the products store (via `storeToRefs`) and `vue-i18n`, and returns a `ProductLines` object.
- `LineStock`: the stock facts a screen passes in for a line. It picks `availability`, `quantity`, `quantityAvailable` and `quantityBackordered` from `LineFacts`, and adds an optional `availabilityDate`. That date is the release date of a preorder or the restock date of a backorder. The wishlist passes the availability answer alone.
- `ProductLines`: the returned interface.
  - `loadProducts(ids)`: calls `store.fetchProductsByIds`. It resolves to `[]` without a request when `ids` is empty. The doc says it loads fresh, in one request per hundred ids.
  - `productOf(id)`: the `Product` from the store dictionary, or `undefined`.
  - `titleOf(id)`: the product title. If the product is missing, it returns `''` while loading and the `product-lines.removed` text once loading has settled. It never returns the raw id.
  - `isRemoved(id)`: `true` only when the store is not loading and the product is missing or has `active === false`.
  - `statusOf(id, stock)`: builds a `LineStatus` by passing `removed`, `purchasable` (from the product) and the stock facts to `lineStatusOf`.
  - `lineLabel(id, stock)`: maps the status to an i18n label, or `undefined` when no label is needed.

## Relationships
- `src/modules/products/store.ts` (`useProductsStore`): the source of `products`, `loading` and `fetchProductsByIds`.
- `src/modules/products/domain/index.ts` (`lineStatusOf`, `LineFacts`, `LineStatus`): the status rules live there. This file only supplies the inputs (removed, purchasable, stock) and turns the result into labels.
- `src/modules/products/domain/line-status.ts`: the neighbor in the domain folder tied to the line-status rules this file consumes.
- `src/modules/products/index.ts`: a sibling neighbor in the module's graph.
- `src/modules/products/tests/product-lines.spec.ts`: the spec for this composable.
- `@/modules/shop` (`backorderPromiseDays`): used for the undated backorder label.
- `formatDay` from the shared formatters utility: formats dates in the preorder and backorder labels.

## Notes
- Because `isRemoved` is `false` while `loading` is true, a line is not flagged as removed until the read settles. The loading state is the store's single `loading` flag.
- `lineLabel` cases:
  - `removed` uses `product-lines.removed`.
  - `off-sale` uses `product-lines.unavailable`.
  - `sold-out` uses `product-lines.out-of-stock`.
  - `too-many` uses `product-lines.insufficient-stock`, pluralized by `quantityAvailable` (`0` if unset).
  - `preorder` uses a dated or undated message, depending on `availabilityDate`.
  - `ships-later` uses a dated message, or an undated one that interpolates `backorderPromiseDays`. An inline comment says the server names a day, 30 from now when the shop named none.
  - Any other status returns `undefined`.
