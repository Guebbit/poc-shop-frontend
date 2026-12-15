---
source: src/modules/cart/tests/cart-view-shipping-radio.spec.ts
source_sha256: 1336aa63f60736cafebab09802ef94ffba149114da865818ff71c34df5ebd1ec
context_sha256: 86b2c293fd0e5f2ab344374ad44124aae0211f4e8283fa023f8e4373dd9aedc4
generated_at: 2026-12-14T10:55:35.476067+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-view-shipping-radio.spec.ts

## Purpose
Vitest spec for the cart page's shipping radio. It checks that the radio reflects what the cart holds as the cart changes, across racing reads and picks: an opening read that answers after a pick must not wipe the pick, a stale read after a pick must not leave the old cost, and a later read saying the method is gone must move the radio off it.

## Key elements
- **`wireModulesIntoCore()`**: called at module load to wire modules into core before the tests run.
- **`vi.mock('@api', …)`**: keeps the real `@api` and replaces `getCart`, `updateCartItemByProductId`, `setCartShippingMethod` and `checkout` with `vi.fn()`.
- **`beforeEach`**:
  - clears `sessionStorage` and resets all mocks;
  - defaults `setCartShippingMethod` to answer with a cart holding the picked method (`aCart([['p1', 2]], shippingMethodId)`);
  - creates a fresh Pinia and sets a stub session viewer (`u1`);
  - loads the `en` locale and routes to `/en/cart`.
- **`calledOnce(api)`**: helper that uses `vi.waitFor` until a mocked API has been called exactly once.
- **Test group** "page opens over a cart the store already holds", with three cases:
  1. The opening `getCart` read resolves before the pick resolves. The selection stays `'standard'` and the checkout button (`[data-test=cart-checkout]`) is not disabled.
  2. The opening read resolves after the pick resolves. The total (`[data-test=cart-total]`) contains `25.00` (2 units at 10, plus 5 for standard shipping).
  3. A later `page.cart.fetchCart()` returns a cart with no shipping method. `selectedShipping()` is expected to be `toBeUndefined()`.

## Relationships
- **`cart-fixtures.ts`**: provides `aCart(items, shippingMethodId?)`, which builds the cart answers and the initial cart.
- **`mount-cart-page.ts`**: provides `mountCartPage(cart)` and the shared `router`. The returned page exposes `pickShipping`, `selectedShipping`, `wrapper` and `cart` (with `fetchCart`).
- **`tests/support/stub.ts`**: `asStub` builds the partial `SessionViewer`.
- **`tests/support/unit/async-answers.ts`**: `gate` creates manually resolved promises to control the order in which reads and picks settle; `answered` wraps values as API answers; the `Answer` type types them.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore` is invoked once at the top.

## Notes
- Ordering is controlled with `gate()` plus `flushPromises()`. The two gated cases differ only in whether the opening read or the pick resolves first.
- `getCart` is mocked with `mockReturnValueOnce`, so each case supplies its own answer. `vi.resetAllMocks()` in `beforeEach` means any default must be re-established there, as is done for `setCartShippingMethod`.
