---
source: src/modules/cart/tests/cart-view-double-submit.spec.ts
source_sha256: 33673b25275c8f34ed930473b5f5352b791f1c406407ee0e2a3288107aefc3c9
context_sha256: 86b2c293fd0e5f2ab344374ad44124aae0211f4e8283fa023f8e4373dd9aedc4
generated_at: 2026-12-14T10:55:05.560271+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-view-double-submit.spec.ts

## Purpose
Vitest spec verifying that the cart page locks down while a "Place order" checkout request is in flight. It checks that the quantity steppers are disabled, that a stepper click still inside its debounce window never triggers a cart update after the order, and that two clicks in the same task send only one checkout.

## Key elements
- `wireModulesIntoCore()`: called at module load, before the mocks.
- `vi.mock('@api', ...)`: keeps the real `@api` exports and replaces `getCart`, `updateCartItemByProductId`, `setCartShippingMethod` and `checkout` with `vi.fn()`.
- `beforeEach`: clears `sessionStorage` and resets all mocks. It defaults `setCartShippingMethod` to resolve with a cart containing `['p1', 2]` and the chosen shipping method. It creates a fresh Pinia and sets a stub session viewer (`u1`). It then loads the `en` locale and routes to `/en/cart`.
- `calledOnce(api)`: wraps `vi.waitFor` to wait until the mocked function has been called exactly once.
- `placingAnOrder()`: arranges the scenario. It mocks `getCart`, mounts the cart page, picks `'pickup'` shipping, and makes `checkout` return a gated promise. It returns `{ page, order }`, where `order` lets a test resolve the checkout.
- `describe('while an order is being placed')` has three tests:
  - The increase and decrease buttons (`[data-test=cart-increase]`, `[data-test=cart-decrease]`) are `disabled` once checkout is called.
  - A stepper click made while the checkout is pending causes no `updateCartItemByProductId` call after the order resolves. The test waits for the route param `id` to become `o1`, then unmounts the page, which flushes pending work.
  - Two `click` triggers on `[data-test=cart-checkout]` dispatched in the same task result in one `checkout` call.

## Relationships
- `cart-fixtures.ts`: supplies `aCart(...)` (the cart data) and `anOrder(...)` (the resolved checkout result).
- `mount-cart-page.ts`: supplies `mountCartPage` and `router`. The page object exposes `wrapper` and `pickShipping`.
- `tests/support/stub.ts`: `asStub` builds the partial `SessionViewer`.
- `tests/support/unit/async-answers.ts`: `gate` creates the controllable checkout promise, `answered` wraps mock results, and `Answer` types them.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` is called once at the top of the file.

## Notes
- The file imports from `./cart-fixtures.ts` in two separate statements (`aCart` and `anOrder`).
- The second test waits for the router to reach the order page before the spec ends. The in-file comment says the order page's lazy chunk would otherwise load after the environment is torn down.
- The third test only works because both clicks are dispatched in the same task, before any re-render could set `disabled`. A guard against the second press therefore cannot rely on the DOM `disabled` attribute.
