---
source: src/modules/cart/tests/cart-line-warning.spec.ts
source_sha256: b1a0c97875f35078691f8f8b80e0ce18933301a8a602e34c9c169098d8bfe70d
context_sha256: 86b2c293fd0e5f2ab344374ad44124aae0211f4e8283fa023f8e4373dd9aedc4
generated_at: 2026-12-14T10:54:41.445207+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-line-warning.spec.ts

## Purpose
Vitest spec verifying that when stock clamps or rejects a signed-in cart line's last write, the cart page shows a persistent, worded warning beside that line (not only a transient toast). It mounts the cart page over the real cart store and injects warnings into the store the way a clamped write would.

## Key elements
- `wireModulesIntoCore()` – called at module load to wire modules into core before the tests run.
- `vi.mock('@api', …)` – keeps the real `@api` but replaces `getCart` and `updateCartItemByProductId` with `vi.fn()`.
- `beforeEach` – clears `sessionStorage`, resets mocks, sets a fresh Pinia, sets a stub signed-in viewer (`u1`), makes `getCart` resolve a two-line cart (`p1`×2, `p2`×1), loads the `en` locale, and routes to `/en/cart`.
- `openCart()` – mounts the cart page over that two-line cart; returns `{ wrapper, cart }` (the page and its real store).
- `clamp(productId)` – builds a `MERCHANDISE_NOT_ENOUGH_STOCK` warning (requested 25, resulting 20).
- Tests in `describe('the warning beside a line')`:
  - A clamp warning on `p1` renders exactly one `[data-test=cart-line-warning]` with the text "Only 20 available, so the line was set to 20 instead of 25." and `role="status"`. It sits within the first line's parent element.
  - A `MERCHANDISE_OUT_OF_STOCK` warning on `p2` renders text containing "cannot be bought right now, so nothing was added".
  - No warning element exists when none are in the store.
  - Calling `cart.updateCartItem('p1', 1)` (with the mocked update returning a warning-free cart) removes only `p1`'s warning. `p2`'s remains, and the update API is called once.

## Relationships
- `src/modules/cart/tests/cart-fixtures.ts` – supplies `aCart([[productId, qty], …])` to build cart data.
- `src/modules/cart/tests/mount-cart-page.ts` – supplies `mountCartPage` (mounts the page with the real store) and the `router` used to navigate to `/en/cart`.
- `tests/support/stub.ts` – `asStub` builds the partial `SessionViewer`.
- `tests/support/unit/async-answers.ts` – `answered` wraps cart data as the mocked API responses.
- `tests/support/unit/wire-modules.ts` – provides `wireModulesIntoCore`.

## Notes
- Warnings are set by assigning `cart.lineWarnings` directly, keyed by product id, rather than by triggering a real clamped write. Only the clear-on-rewrite test goes through `updateCartItem`.
- Tests assert on English copy, so the `en` locale must be loaded in `beforeEach`.
