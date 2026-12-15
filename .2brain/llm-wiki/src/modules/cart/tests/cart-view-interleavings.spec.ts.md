---
source: src/modules/cart/tests/cart-view-interleavings.spec.ts
source_sha256: 603af9bf7a2cdfd73e682569f620267d1c4d57ed210797aec731d1e90282ab0b
context_sha256: 86b2c293fd0e5f2ab344374ad44124aae0211f4e8283fa023f8e4373dd9aedc4
generated_at: 2026-12-14T10:55:21.941918+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-view-interleavings.spec.ts

## Purpose
Vitest spec that mounts the cart page over the **real** Pinia store (only the `@api` functions are mocked) and checks orders of events that hold: the shipping radio seeded from the server, a quantity step settled before checkout is sent, and a checkout whose answer was lost being retried as the same request. Its header says it complements a `cart-view.spec.ts` that stubs the store's methods and owns what each refusal renders. This file owns what the page and the real store do to each other.

## Key elements
- **`wireModulesIntoCore()`**: called at module top, before the `@api` mock.
- **`vi.mock('@api')`**: keeps the original exports but replaces `getCart`, `updateCartItemByProductId`, `setCartShippingMethod` and `checkout` with `vi.fn()`.
- **`beforeEach`**: clears `sessionStorage`, resets mocks, and makes `setCartShippingMethod` answer with a cart holding the picked method (`aCart([['p1', 2]], shippingMethodId)`). It then creates a fresh Pinia, sets a stub session viewer (`u1`), loads the `en` locale and routes to `/en/cart`.
- **`afterEach`**: empty body; only a comment about restoring spies.
- **`calledOnce(api)`**: helper using `vi.waitFor` to wait until a mock has been called exactly once.
- **`sent()`**: helper returning `[Idempotency-Key header, JSON body]` for every `checkout` call.
- **`describe('the shipping radio')`**: the radio opens on the server-held method; a pick made after the opening read is kept and the total includes its cost (25.00); a 409 refusal reverts the selection to `undefined`.
- **`describe('a quantity step and the order that follows it')`**: checkout is not called until a gated `updateCartItemByProductId` answer resolves (quantity 3 sent); a failed step (503) means checkout is never called.
- **`describe('an order whose answer was lost')`**: after a `lostAnswer()` rejection the button is re-enabled, and the retry sends the same key and body. Once the retry is answered, the page pushes a route containing the order id `o1` and the cart ends empty.

## Relationships
- `src/modules/cart/tests/cart-fixtures.ts`: supplies `aCart` (cart builder, optional shipping method) and `anOrder` (checkout response).
- `src/modules/cart/tests/mount-cart-page.ts`: supplies `mountCartPage` (returns a page object with `selectedShipping()`, `pickShipping()`, `wrapper`, `cart`) and the shared `router`.
- `tests/support/stub.ts`: `asStub` builds the partial session viewer.
- `tests/support/unit/async-answers.ts`: `gate` (manually resolved promise), `lostAnswer`, `answered`, and the `Answer` type, used to control API timing and outcomes.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` is called to wire modules before the tests run.

## Notes
- `cart-fixtures.ts` is imported twice, in two separate import statements (`aCart`, then `anOrder`).
- The `afterEach` hook has no code, so spies such as `router.push` are not restored there. Mocks are reset in `beforeEach` via `vi.resetAllMocks()`.
- Idempotency is read from `config.headers['Idempotency-Key']` on the `checkout` call.
- The header points to other specs for related cases: crossed or foreign answers (`store-stale-answer.spec.ts`, `store-late-answer.spec.ts`) and the shipping radio's own cases (`cart-view-shipping-radio.spec.ts`).
