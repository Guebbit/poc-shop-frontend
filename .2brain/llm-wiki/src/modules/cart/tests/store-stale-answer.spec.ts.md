---
source: src/modules/cart/tests/store-stale-answer.spec.ts
source_sha256: 46b7cdc967121b5bc25adc503dab4935a906e06428f4daa1a838646b70447db6
context_sha256: 22a33c0320bc7e94299ff86bb77fd5f22dda0aee53ca0b2ca4962a526f0eec64
generated_at: 2026-12-14T11:05:57.183453+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/store-stale-answer.spec.ts

## Purpose
Vitest spec for the cart Pinia store when server answers arrive out of order. Every write takes a ticket when it is sent, and its answer is applied only if no fresher one has already landed. The shown cart must therefore match the answer to the last request issued, whatever order the network delivers them in. The in-order control case lives in `store-interleavings.spec.ts`.

## Key elements
- `vi.mock('@api', ...)`: replaces all cart API functions (`getCart`, `addCartItem`, `updateCartItemByProductId`, `deleteCartItemByProductId`, `checkout`, etc.) with `vi.fn()` mocks.
- `freshStore` / `disposeAll` (from `trackStores()`): creates a tracked store, and `afterEach` disposes them all.
- `beforeEach`: clears `localStorage`, installs a new Pinia, and resets all mocks.
- Table test (`it.each`): six `[first, second]` action pairs (add→update, update→updateOther, read→update, shipping→read, update→remove, update→clear). The later request's answer is delivered first, then the older one. The test expects `store.cart` to equal the newer answer.
- Property test: `fc.assert` with `fc.scheduler()` and a fixed seed (`20_261_004`). It fires `addCartItem`, `updateCartItem` and `removeCartItem` for `p1` and lets the scheduler choose every delivery order. It expects the final cart to be the third write's answer.
- Checkout test: after `fetchCart`, a step is issued and `checkout()` is started with a gated promise. The order is resolved first, then the earlier step answers late. The test expects `store.cartItems` to stay `[]`.

## Relationships
- `cart-fixtures.ts`: provides `aCart` (cart builder from `[productId, qty]` pairs) and `anOrder`.
- `cart-interleave.ts`: provides `ACTIONS` (named actions such as `add`, `update`, `updateOther`, `read`, `shipping`, `remove`, `clear`) and `issue(store, action)`. `issue` returns a handle with `answer(...)` and `settled`.
- `track-stores.ts`: provides `trackStores()` for store creation and disposal.
- `tests/support/unit/async-answers.ts`: provides `gate` (a manually resolved promise), `answered` (wraps a value as an API answer) and the `Answer` type.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time, before the mocks are set up.

## Notes
- The property test calls `setActivePinia(createPinia())` inside each run, so state does not carry over between generated schedules.
- The mocked API results in the property test are cast `as never` to fit the scheduler's promises.
