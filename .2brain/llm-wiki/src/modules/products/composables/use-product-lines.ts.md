---
source: src/modules/products/composables/use-product-lines.ts
generated_at: 2026-12-19T11:38:49.742614+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/composables/use-product-lines.ts

## Purpose
A Vue composable that does the product join for lists of id-only lines (such as cart and wishlist lines). It batch-loads product records into the products store, then reads each line's product, title, status and label from that shared dictionary. Lines therefore show the same record the product page shows, not a copy held by the line's own module.

## Key elements
- **`useProductLines()`**: the composable. Call it once in a component's setup. It binds to the products store and `vue-i18n`, and returns a `ProductLines` object.
- **`LineStock`**: the stock facts a screen passes for one line. It picks `availability`, `quantity`, `quantityAvailable` and `quantityBackordered` from `LineFacts`, and adds an optional `availabilityDate`. The wishlist passes only the availability answer.
- **`ProductLines`**: the returned interface:
  - `loadProducts(ids)`: calls `store.fetchProductsByIds`. It returns `Promise.resolve([])` for an empty list without calling the store. Its doc comment says "fresh" and "one request per hundred ids". That batching is not visible in this file.
  - `productOf(id)`: looks up the product in the store's `products` dictionary. It returns `undefined` while loading or when the shopper can't see the product.
  - `titleOf(id)`: returns the product title. If the product is missing, it returns `''` while loading and the `product-lines.removed` text once loading has settled. It never returns the raw id.
  - `isRemoved(id)`: `true` when loading has finished and the product is missing or `active === false`.
  - `statusOf(id, stock)`: calls `lineStatusOf` with `removed`, `purchasable` and the stock fields. It returns a `LineStatus`.
  - `lineLabel(id, stock)`: maps the status to a translated label. It returns `undefined` when the line can be bought as it stands.

## Relationships
- **`src/modules/products/store.ts`**: uses `useProductsStore()` and reads `products` and `loading` through `storeToRefs`. It calls `fetchProductsByIds`.
- **`src/modules/products/domain/index.ts`** and **`src/modules/products/domain/line-status.ts`**: the file imports `lineStatusOf` and the `LineFacts` and `LineStatus` types from `../domain`. The domain decides the status. This file supplies `removed` and `purchasable` from the product.
- **`src/modules/products/index.ts`** and **`src/modules/products/tests/product-lines.spec.ts`**: these are graph neighbors, but the file's content shows no direct interaction. Presumably the module index exposes this composable and the spec tests it. Neither is visible in the file itself.
- The file also imports `backorderPromiseDays` from `@/modules/shop`, used in the undated backorder label, and `formatDay` from `@/infrastructure/utils/formatters.ts`, used to format dates in the preorder and backorder labels.

## Notes
- `lineLabel` maps statuses to i18n keys under `product-lines.*`:

  | Status | Label |
  |---|---|
  | `removed` | removed |
  | `off-sale` | unavailable |
  | `sold-out` | out-of-stock |
  | `too-many` | insufficient-stock, with a count |
  | `preorder` | preorder, or preorder-undated when there is no date |
  | `ships-later` | backorder, or backorder-undated when there is no date |

  The undated backorder label uses `backorderPromiseDays`. A code comment says the server always names a day, 30 from now when the shop named none.
- The `too-many` label uses `quantityAvailable ?? 0` as both the interpolation count and the plural-choice argument.
- Hidden or deleted products look the same from outside: the read settles without them. Staff reads still return hidden products, which is why `isRemoved` also checks `active === false`.
- While `loading` is true, `isRemoved` is `false` and `titleOf` is blank. A line therefore never flashes "removed" while its products are still being fetched.
- The module doc says the server does not repeat product details on the line. For that reason, `statusOf` tells off-sale, removed and sold-out apart using the product record.
