---
source: src/modules/cart/composables/use-guest-cart.ts
source_sha256: 7818eb72a86ed9e9ceab780f96cdf5cd57612a05603a70b7cca7aa053edbee25
context_sha256: 3e172478251b2aa7b4d88a492f69db2ad15547b61baa4a962d3aaf60dcdbd3c3
generated_at: 2026-12-14T10:49:50.540130+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/composables/use-guest-cart.ts

## Purpose
A composable holding the signed-out visitor's cart: a list of `{ productId, quantity }` lines persisted in this browser's `localStorage`. It is called inside the cart store's setup, so the list lives and dies with the store. The store keeps the server-dependent part, sending the merge (`mergeGuestCart`). This file supplies the idempotency key the merge travels under.

## Key elements
- **`useGuestCart()`** is the only export. It starts the guest cart for the calling scope and returns the items below.
- **`guestLines`** is a `ref<GuestCartLine[]>` initialised from `readGuestCart()`. It only changes by being replaced, never mutated, so a plain `watch` persists it with `writeGuestCart`. The watch callback is wrapped so the previous list isn't passed as `writeGuestCart`'s clock parameter.
- **`guestQuantity`** is a computed total of units (`guestCartQuantity`).
- **`hasGuestLines`** is a computed that is true when the list is non-empty.
- **`addGuestItem(productId, quantity)`** adds units, growing an existing line. It returns `false` and leaves the cart unchanged when the cart is at its distinct-product limit and the product is new.
- **`updateGuestItem(productId, quantity)`** sets a line's exact quantity, kept within the allowed range by `setGuestLineQuantity`.
- **`removeGuestItems(productIds)`** drops the lines for those products.
- **`clearGuestCart()`** empties the list.
- **`mergeKeyFor(lines)`** returns the `Idempotency-Key` for a merge of those lines:
  - It serialises the lines with `JSON.stringify`.
  - If the stored pending attempt (`readMergeAttempt`) has the same body, it reuses that key.
  - Otherwise it generates a `crypto.randomUUID()` key and saves it with `writeMergeAttempt`.
- **`onStorage`** is a `storage` event listener. It re-reads the cart when the event's key is `GUEST_CART_STORAGE_KEY` or `null` (storage cleared), so two tabs don't overwrite each other.

## Relationships
- **`src/modules/cart/domain/index.ts`** (with `src/modules/cart/domain/guest-cart.ts` behind it) provides the pure line operations `addGuestLine`, `setGuestLineQuantity`, `removeGuestLines` and `guestCartQuantity`, plus the `GuestCartLine` type. This composable assigns their results to `guestLines`.
- **`src/modules/cart/guest-cart-storage.ts`** provides `readGuestCart`, `writeGuestCart`, `readMergeAttempt`, `writeMergeAttempt` and `GUEST_CART_STORAGE_KEY`. All `localStorage` access goes through it.
- **`src/modules/cart/store.ts`** is listed as a graph neighbor. Per the file's own docs, the composable is called inside the cart store's setup, and the store does the server merge (`mergeGuestCart`).
- **`src/modules/cart/index.ts`** is listed as a graph neighbor. The source doesn't show how it is used.
- **`tests/support/unit/keyed-write-cases.ts`** is a unit-test support file in the dependency graph. The source doesn't show how it is used.

## Notes
- The `storage` listener is added with `addEventListener` and removed via `onScopeDispose`, so the composable must run inside an effect scope (such as a store setup).
- The `storage` event fires in every document except the one that wrote, so a tab never re-reads its own writes.
- The merge key is stored, so it survives a reload. It stays the same while the lines are identical, so a retry after an inconclusive response (dropped connection, 5xx) is the same call to the server. Different lines get a fresh key.
- Further detail is in `docs/modules/cart-guest.md`.
