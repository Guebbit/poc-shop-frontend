---
source: src/modules/cart/tests/cart-first-read-skeleton.spec.ts
source_sha256: 407f7bbb6d3c9c9483fd941fca0c4674368f6fa8c6d27916ecf716470ff33634
context_sha256: 86b2c293fd0e5f2ab344374ad44124aae0211f4e8283fa023f8e4373dd9aedc4
generated_at: 2026-12-14T10:53:34.569373+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-first-read-skeleton.spec.ts

## Purpose
Vitest spec verifying that the signed-in cart page shows a reserved-height skeleton while its first `getCart` read is still pending, rather than the empty state or the lines. Holding the finished page's room keeps the footer from jumping when the lines arrive (Core Web Vitals, CLS).

## Key elements
- **`wireModulesIntoCore()`**: called at module load, before the mocks, to wire modules into core.
- **`vi.mock('@api')`**: keeps the real `@api` exports but replaces `getCart` with a `vi.fn()`.
- **`beforeEach`**: clears `sessionStorage`, resets all mocks, installs a fresh Pinia, sets a stub signed-in viewer (`u1`) in `useSessionStore`, loads the `en` locale, then routes to `/en/cart` and waits for the router to be ready.
- **Test: pending read**: `getCart` returns a never-resolved `gate()` promise. Expects `[data-test=cart-skeleton]` present, no "empty" text and no `[data-test=cart-checkout]`.
- **Test: read answers**: resolves the gate with `answered(aCart([['p1', 2]]))` and calls `flushPromises`. Expects the skeleton gone and the checkout present.
- **Test: empty cart**: `getCart` resolves to an empty cart. Expects no skeleton, no checkout, and the text "Your cart is empty".
- **Test: revisit**: mounts with a cart already in the store (`mountCartPage(aCart(...))`) while `getCart` stays pending. Expects no skeleton and the checkout present.

## Relationships
- `src/modules/cart/tests/cart-fixtures.ts`: supplies `aCart`, which builds cart data from `[productId, quantity]` pairs.
- `src/modules/cart/tests/mount-cart-page.ts`: supplies `mountCartPage`, which returns `{ wrapper }` and accepts an optional preloaded cart, and the shared `router`.
- `tests/support/stub.ts`: `asStub` types the partial viewer object as `SessionViewer`.
- `tests/support/unit/async-answers.ts`: `gate` makes a controllable pending promise. `answered` wraps a value as an API answer. The `Answer` type types the mocked `getCart` result.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` is invoked once at the top of the file.

## Notes
- The `gate()` promises in the pending-read tests are never resolved, so `getCart` stays unresolved for the whole test.
- The skeleton and checkout are located through `data-test` attributes. The empty state is checked by its English text.
