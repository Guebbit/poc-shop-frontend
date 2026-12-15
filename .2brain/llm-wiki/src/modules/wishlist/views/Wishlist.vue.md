---
source: src/modules/wishlist/views/Wishlist.vue
source_sha256: 57c09d54ed6eb25622bcdba908db258187ea8d6c1d799ade3b37f2d64073c950
context_sha256: 733fd628740f0363e2a5f8aae0de8c5ed7d925d24aedd4a0636cbdb91306c371
generated_at: 2026-12-14T13:24:31.396251+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/views/Wishlist.vue

## Purpose

The wishlist page. It renders the saved product lines from the wishlist store, looks up each product's title and image through the products module, and offers two actions per line: move to cart and remove. The wishlist store holds ids only. Each line shows an availability chip, such as "Sold out" or "No longer available", based on the shared availability answer.

## Key elements

- **Named component block**: a plain `<script>` block that sets `name: 'WishlistPage'`. `<script setup>` can't declare a name, so this gives devtools and `<KeepAlive>` a stable one.
- **Store bindings**: `fetchWishlist`, `removeFromWishlist` and `moveToCart` come from `useWishlistStore()`. `items` and `loading` are taken as refs through `storeToRefs`. One `loading` flag covers both actions, so either one disables the other.
- **`useProductLines()`**: supplies `titleOf`, `productOf`, `loadProducts`, `lineLabel`, `statusOf` and `isRemoved`. The first two are used to render each line.
- **`stockOf(productId)`**: reads `availability` and `availabilityDate` from `availabilityOf(productId)`, for the label and status helpers.
- **`availabilityWatchers` / `savedIds`**: `useSlot('availability-watch')` returns components contributed by other modules. The template renders each one with `product-ids` set to the saved ids and `stale-time` set to 30 seconds. This is a slot because the module that owns the availability read can't be imported here.
- **`productsListTo` / `productTargetTo(id)`**: use `linkIfRouted` to build links to `ProductsList` and `ProductTarget`. They return `undefined` when the route isn't registered.
- **`handleMoveToCart(id)`**:
  - Clears the line-action error, then calls `moveToCart`.
  - If the returned `warnings` array is non-empty, it toasts `warning-not-moved`. Otherwise it toasts `success-moved`.
  - A rejection goes to `reportLineActionError`.
- **`handleRemove(id)`**: the same pattern. It toasts `success-removed` on success.
- **`useBlockingError()`**: one shared `lineActionError` instance, shown in an `InlineErrorAlert` above the list. It covers both line actions.
- **`load()`**:
  - Resets `loadFailed`, then calls `fetchWishlist`.
  - On success it calls `loadProducts` with the line ids in one batch.
  - On failure it sets `loadFailed` and calls the toast handler from `useAmbientError()`.
  - It runs on `onMounted` and is also wired to the Retry button.
- **Template states**:
  1. Load-failed empty state with a Retry button (`data-test="wishlist-load-failed"`), shown when `loadFailed`, not loading, and no items.
  2. Normal empty state with an optional "go to products" button, shown when not loading and no items.
  3. The list of `v-card` lines. Each has a `LazyImage` (decorative, `alt=""`), a title that is a router link when routed and plain text otherwise, and an availability chip. The chip appears only when `lineLabel` returns something. It is `info` for the `preorder` and `ships-later` statuses and `warning` otherwise. The line also has Move-to-cart and Remove buttons.

## Relationships

- **`src/modules/wishlist/store.ts`** (`useWishlistStore`): the source of `items` and `loading`, and of the three actions (fetch, remove, move-to-cart). `moveToCart` resolves to a warnings array that decides which toast is shown.
- **`src/infrastructure/utils/logger.ts`**: this file doesn't import or call it directly.
- **`src/modules/wishlist/tests/wishlist-view.spec.ts`**: the spec for this view. It likely targets the `data-test` hooks here (`wishlist-item`, `wishlist-move-to-cart`, `wishlist-remove`, `wishlist-line-availability`, `wishlist-line-action-error`, `wishlist-load-failed`, `wishlist-load-retry`).
- **Other imports, not graph neighbors**: `@/modules/products` supplies `availabilityOf` and `useProductLines`. The slot and routing helpers (`useSlot`, `linkIfRouted`) come from the kernel. `@guebbit/vue-toolkit` supplies the toast store.

## Notes

- Move-to-cart is disabled only when `loading` is true or `isRemoved(productId)` is true. Sold-out and off-sale lines stay enabled, and the store's warnings turn the result into a "not moved" toast.
- This module doesn't declare a dependency on `products`, so both route links are guarded with `hasRoute`-style checks through `linkIfRouted`. A build without `products` renders plain-text titles and no catalogue button.
- A failed wishlist read is shown as an error state with Retry, not as "nothing saved yet".
- The availability chip is the only place line status appears. Its data comes from the `availability-watch` slot components, which the page doesn't implement itself.
