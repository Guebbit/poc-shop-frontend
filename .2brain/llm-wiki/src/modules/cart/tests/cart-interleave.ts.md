---
source: src/modules/cart/tests/cart-interleave.ts
source_sha256: 1ed0ccfe308d2e480557eeb8f79cd660e2617cce0cefca807f33e01ae67930db
context_sha256: 9fab4a62c08a928a404e3546e33f80897188dd33c09d8c9169e8fa16a9638850
generated_at: 2026-12-14T10:54:03.178281+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-interleave.ts

## Purpose
A shared test helper for cart store specs. It starts cart store actions against server answers that the test holds back, so a spec decides the order in which the "network" delivers them. It only works in a spec that mocks `@api` with a `vi.fn()` per cart operation. `vi.mock` applies to this file too, because it mocks the module graph rather than the importing file.

## Key elements
- `CartStore`: type alias for `ReturnType<typeof useCartStore>`.
- `signInAs(id?)`: sets `useSessionStore().viewer` to a customer with that id (`<id>@x.test`, verified), or to `undefined` to sign out. It returns `nextTick()` so the store's watchers run.
- `Action`: interface for one store action. `api` is the mocked client function, and `run(store)` starts the action.
- `ACTIONS`: a map of the actions that replace the cart with the server's answer. The keys are `add`, `update`, `updateOther`, `remove`, `clear`, `shipping` and `read`.
  - `add` calls `addCartItem('p1', 1)`.
  - `update` calls `updateCartItem('p1', 5)`.
  - `updateOther` calls `updateCartItem('p2', 7)`.
  - `remove` calls `removeCartItem('p1')`.
  - `clear` calls `clearCart()`.
  - `shipping` calls `setShippingMethod('standard')`.
  - `read` calls `fetchCart()`.
  - `update` and `updateOther` share the same mocked API, `updateCartItemByProductId`.
- `Held`: a request that is on the wire. `settled` is the store's own promise for the action, and it never rejects. `answer(cart)` delivers the server's answer for that request.
- `issue(store, action)`: creates a `gate`, queues its promise with `mockReturnValueOnce`, and runs the action. It then waits with `vi.waitFor` until the mock has recorded exactly one new call, so the request has left before it returns a `Held`. Calling `answer(cart)` resolves the gate with `answered(cart)`.

## Relationships
- `../store`: only the type of `useCartStore` is imported. The actions it calls (`addCartItem`, `updateCartItem`, `removeCartItem`, `clearCart`, `setShippingMethod`, `fetchCart`) are the ones under test.
- `tests/support/unit/async-answers.ts`: provides `gate` (a controllable promise), `answered` and the `Answer` type.
- Specs in `cart/tests/` that use it for ordering cases: `store-add-key`, `store-checkout-key`, `store-interleavings`, `store-late-answer`, `store-stale-answer` and `store-stock-poll`. The composable specs `use-cart-focus-refresh` and `use-cart-stock-poll` are also listed as neighbors.

## Notes
- `issue` calls `mockReturnValueOnce` and counts calls to the mock. Concurrent `issue` calls on the same API therefore queue answers in call order.
- `settled` swallows rejections with `.catch(() => undefined)`, so a spec can await it without handling errors.
- `ACTIONS` uses `satisfies Record<string, Action>`, which keeps the key names narrow. The `ACTIONS` object is built at import time with `vi.mocked(...)`, so the `@api` mock has to be registered before this file loads.
