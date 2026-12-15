---
source: src/modules/cart/guest-cart-storage.ts
source_sha256: 7689d9ab6973b9da61344434f648f9dca476f88673c29d175997848d885c1c11
context_sha256: 62859cb2da53336d940d7974a6c6bea7dc3c3c2580240fd1bf6f0b8f9f037c6f
generated_at: 2026-12-14T10:51:51.589512+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/guest-cart-storage.ts

## Purpose
Persists a guest's cart in the browser's `localStorage` between page loads, as the `{ productId, quantity }` line list defined by the cart domain. Nothing reaches the server until the visitor signs in and `POST /cart/merge` takes it over. A second key holds the merge call still awaiting a conclusive answer, so a retry after a reload repeats the same call. `localStorage` is used instead of `sessionStorage` so a cart survives closing the tab.

## Key elements
- `GUEST_CART_STORAGE_KEY`: the storage key for the cart (`BROWSER_STORAGE_NAME.guestCart`). It is also the key a `storage` event names when another tab changes the cart.
- `GUEST_MERGE_ATTEMPT_STORAGE_KEY`: the storage key for the pending merge attempt (`BROWSER_STORAGE_NAME.guestCartMergeAttempt`).
- `readGuestCart(now?)`: reads and validates the saved cart with `parseStoredGuestCart`. Returns an empty list if nothing is saved, the value is invalid, the cart is expired (unchanged for thirty days), or storage is unavailable. If the result is empty, it also removes the key.
- `writeGuestCart(lines, now?)`: saves `{ savedAt: now, lines }`. An empty cart removes the key instead.
- `readMergeAttempt()`: returns the saved `MergeAttempt`, or `undefined` if none is saved, it is invalid, or storage is unavailable.
- `writeMergeAttempt(attempt)`: saves the in-flight attempt. Passing `undefined` removes it.
- `linesOfMergeAttempt(attempt)`: parses the attempt's `body` back into valid `GuestCartLine`s. It returns none if the body is not a cart.

## Relationships
- Imports `parseGuestCart`, `parseMergeAttempt`, `parseStoredGuestCart` and the `GuestCartLine` and `MergeAttempt` types from the cart domain (`src/modules/cart/domain/index.ts`, which exposes the guest-cart definitions in `src/modules/cart/domain/guest-cart.ts`). These do all shape validation and the expiry check.
- Also relies on shared infrastructure helpers for guarded storage access (`readJson`, `writeJson`, `parseJsonSafe`) and for the key names (`BROWSER_STORAGE_NAME`); these are outside the cart module.
- The store (`src/modules/cart/store.ts`) and the `src/modules/cart/composables/use-guest-cart.ts` composable sit alongside it in the cart module, and `src/modules/cart/index.ts` is the module's public entry point. This file imports none of them.
- Tested by `src/modules/cart/tests/guest-cart-storage.spec.ts`. The store, input-validation and property specs (`guest-cart-store.spec.ts`, `guest-cart-input-validation.spec.ts`, `guest-cart.property.spec.ts`) also cover guest-cart behavior around it.

## Notes
- Every access goes through the guarded safe-storage helpers. If storage is blocked or full, the cart still works in memory for the life of the page but is not saved.
- `now` defaults to `Date.now()` and can be passed in, which makes expiry deterministic in tests.
- Reading an empty or expired cart has a side effect: `readGuestCart` calls `writeJson` with no value to remove the key.
