---
source: src/modules/cart/tests/cart-view-stale-refusal.spec.ts
source_sha256: 36c48bcc0b8f8677b9685cc4c4fb3cc0421dcd616f76e2ac3cd7d0f2904684d5
context_sha256: c5a1ccfc0c25301ff1210b70fb1623b7af7ab8c32bc299dd4729a5b7da0e22d6
generated_at: 2026-12-14T10:55:51.606484+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-view-stale-refusal.spec.ts

## Purpose
Vitest spec for the cart page's behavior when a lost checkout answer leads to a refusal saying the screen is out of date. It covers `CART_EMPTY`, `IDEMPOTENCY_IN_FLIGHT`, and a bare 500. It checks that the page re-reads the cart, waits for and replays a still-running attempt under the same idempotency key, and settles a 500 by looking at what the server now holds.

## Key elements
- `wireModulesIntoCore()` is called at import time to set up module wiring for the tests.
- `vi.mock('@api', …)` keeps the real module but replaces `getCart`, `updateCartItemByProductId`, `setCartShippingMethod` and `checkout` with mocks.
- `beforeEach` clears `sessionStorage`, resets mocks, and makes `setCartShippingMethod` answer with a cart holding the picked method. It then creates a fresh Pinia, sets a stub session viewer, loads the `en` locale, and routes to `/en/cart`.
- `afterEach` restores real timers.
- `openThenRefuse(serverNow)` is a helper. It mounts the page over a basket (`p1` × 2) and picks `pickup` shipping. It then makes later `getCart` reads return `serverNow`, and returns the mounted page.
- Test cases, all under `describe('a refusal that says the screen is out of date')`:
  - **`CART_EMPTY` (409):** after clicking checkout, no `cart-item` elements remain.
  - **`IDEMPOTENCY_IN_FLIGHT` that never ends:** uses fake `setTimeout` and advances by the sum of `IN_FLIGHT_RETRY_DELAYS_MS`. It expects `1 + IN_FLIGHT_RETRY_DELAYS_MS.length` checkout calls and an empty cart view.
  - **`IDEMPOTENCY_IN_FLIGHT` then success:** the second call returns an order `o1`. It asserts that both calls sent the same `Idempotency-Key` header and that the route param `id` becomes `o1`.
  - **Bare 500 with an empty cart:** the order was written, so the route goes to `OrdersList`.
  - **Bare 500 with a full cart:** the route stays on `Cart`, and a second click sends a different `Idempotency-Key` than the first.

## Relationships
- `src/modules/cart/idempotent-calls.ts`: supplies `IN_FLIGHT_RETRY_DELAYS_MS`, which sets the timer advance and the expected call count.
- `src/modules/cart/tests/cart-fixtures.ts`: supplies `aCart` (cart builder) and `anOrder` (order builder).
- `src/modules/cart/tests/mount-cart-page.ts`: supplies `mountCartPage` and the shared `router`. The page object exposes `wrapper` and `pickShipping`.
- `tests/support/stub.ts`: `asStub` builds the partial `SessionViewer`.
- `tests/support/unit/async-answers.ts`: `answered` wraps resolved API answers, and `apiRejection(status, code)` builds rejections.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` is called before the mocks are set up.

## Notes
- Timer tests fake only `setTimeout` (`toFake: ['setTimeout']`), so promises and other timers behave normally.
- Idempotency keys are read from `config.headers['Idempotency-Key']` on the `checkout` mock calls.
- The last test documents why a new key is needed after a 500. A recorded 500 is replayed for as long as the server keeps the key.
- `aCart` and `anOrder` are imported on separate lines from `./cart-fixtures.ts`.
