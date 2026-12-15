---
source: src/modules/wishlist/tests/wishlist-toggle.spec.ts
source_sha256: 7e6a158f2a8511e7f92bac0eaed3fd48ea38cee06dccf46a811397f95a3b86e0
context_sha256: acbebe23c48e26ca3cc590acb8fb59afe1b5fe040641790c164ceaa90ad08f37
generated_at: 2026-12-14T13:23:42.851408+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/tests/wishlist-toggle.spec.ts

## Purpose
Vitest unit spec for the wishlist "heart" (`WishlistToggle`), the component the wishlist module contributes to the product page's `product-actions` slot. It checks that the heart is absent for guests, that it saves or unsaves a product depending on the list contents, and that it shows an error state when the write fails.

## Key elements
- `wireModulesIntoCore()`: called at module load to register the modules with the core before any test runs.
- `PRODUCT`: fixture `Product` (`p1`, "Widget", 1.00 EUR) using `NO_PRODUCT_ACTIONS` from the products test fixtures.
- `signIn()`: calls `signInForTest()`, then sets `useSessionStore().viewer` to a `customer` user.
- `mountToggle(saved)`: fills `wishlist.items` with the given product ids (all `in_stock`) and stubs `ensureWishlist` to resolve with those items, so no real fetch happens. It mounts `WishlistToggle` with the Vuetify and i18n plugins and returns `{ wishlist, wrapper }`.
- `beforeEach`: installs a fresh Pinia and loads the `en` locale.
- Tests in `describe('the wishlist heart')`:
  - A guest sees nothing: `[data-test=wishlist-toggle]` does not exist.
  - Clicking when the product is not on the list calls `addToWishlist('p1')`.
  - Clicking when the product is on the list calls `removeFromWishlist('p1')`, and the button text is then `Saved`.
  - If `addToWishlist` rejects, `[data-test=wishlist-toggle-error]` appears.

## Relationships
- `src/modules/wishlist/components/WishlistToggle.vue`: the component under test. The spec relies on its `data-test` hooks `wishlist-toggle` and `wishlist-toggle-error`.
- `src/modules/wishlist/store.ts`: supplies `useWishlistStore`. The spec seeds `items` and spies on `ensureWishlist`, `addToWishlist` and `removeFromWishlist`.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.
- `tests/support/unit/fake-session.ts`: provides `signInForTest`.
- `src/modules/cart/tests/guest-cart.property.spec.ts`: no interaction is visible in this file.

## Notes
- The spec sets up an authenticated session in two steps: `signInForTest()` and then an explicit `session.viewer` assignment.
- The spec never calls the real wishlist API. All store actions are mocked, so it tests only the component's reaction to them.
- The `Saved` assertion in the unsave test runs right after the click and without `flushPromises`. The error test does call `flushPromises` before it checks.
