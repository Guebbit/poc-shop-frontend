---
source: src/modules/wishlist/store.ts
source_sha256: a2925185cb7524825b39a1edee66e2fe09b3d4bfcf0773e9b48056f80e1d5a5e
context_sha256: 6e3c90e9ecaf49dda707dc3dd943c78c6c690912cdf4471a72d4b4d44d282647
generated_at: 2026-12-14T13:22:00.359777+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/store.ts

## Purpose
Pinia store (`useWishlistStore`) holding the visitor's saved products as id-only `WishlistItem` lines. Every mutating action replaces the local list wholesale with the payload the API returned. `moveToCart` also refetches the cart store, so the header badge can't lag behind the write.

## Key elements
- **`useWishlistStore`**: the only export. It's a setup-style Pinia store with id `'wishlist'`.
- **`items`**: a `ref<WishlistItem[]>` of the saved lines.
- **`loading`**: the loading flag from the toolkit's `useStructureRestApi` (resource key `wishlist`, shared `queryClient`). Its `fetchAny` wraps every API call.
- **`isSaved(productId)`**: an O(1) lookup backed by the computed `savedProductIds` Set. Heart icons read it.
- **`fetchWishlist()`**: always calls `getWishlist` on the server.
- **`ensureWishlist()`**: a memoized read for components that only need to know what's saved.
  - The first call fetches, and later calls reuse that promise, so many hearts cost one `GET /wishlist`.
  - On failure it toasts once via `notifyErrorMessages`, clears the cached promise, and resolves `undefined`. It never rejects.
- **`addToWishlist(productId)`**: calls `createWishlistItem({ productId })`. The server treats this as idempotent.
- **`removeFromWishlist(productId)`**: calls `deleteWishlistItem`.
- **`moveToCart(productId)`**: calls `moveWishlistItemToCart`, stores the returned list, then awaits `useCartStore().fetchCart()`. It resolves with the `CartWarning[]` from the answer. The array is empty on success. If stock held the product back, it holds a warning and the line stays saved.
- **`replaceItems(call)`** (internal): runs a call through `fetchAny`. It takes a ticket from `tickets` and writes `items` only if that ticket is still the latest.

## Relationships
- **`src/modules/wishlist/views/Wishlist.vue`** and **`src/modules/wishlist/components/WishlistToggle.vue`** are the consumers. The toggle is the "heart" that `isSaved` and `ensureWishlist` serve, and the view joins the saved ids against its own product data.
- **`src/modules/wishlist/index.ts`** is the module entry point for the store.
- **`@/modules/cart`**: `moveToCart` calls `useCartStore().fetchCart()`. This is the store's only dependency on cart.
- **`@api`**: the generated client calls `getWishlist`, `createWishlistItem`, `deleteWishlistItem` and `moveWishlistItemToCart`.
- **Infrastructure helpers**:
  - `createRequestTickets` orders concurrent answers.
  - `useResetOnViewerChange` clears state when the viewer changes.
  - `notifyErrorMessages` reports errors.
  - `queryClient` is shared with the REST slice.
- **Tests** in `src/modules/wishlist/tests/` cover this store: `store.spec.ts`, `store-ordering.spec.ts` and `move-to-cart-checkout-key.spec.ts`. The toggle and view specs (`wishlist-toggle.spec.ts`, `wishlist-view.spec.ts`) exercise it through the components.

## Notes
- **Stale answers are dropped.** A slower, older response never overwrites a newer one. A viewer change calls `tickets.reset()`, which invalidates responses still in flight for the previous person.
- **Viewer change reset.** It clears `items` and the cached `shared` promise, so the next person's hearts ask the server afresh.
- **Return values differ by action.** Actions resolve with the list the store holds after the call. If a newer answer already landed, that is the newer list rather than the call's own payload. `moveToCart` resolves with warnings instead.
- **No cart payload is invented.** The cart is refetched from the server rather than patched locally.
- **`ensureWishlist` is the only action that swallows errors.** The other actions leave error handling to `fetchAny` and the caller.
