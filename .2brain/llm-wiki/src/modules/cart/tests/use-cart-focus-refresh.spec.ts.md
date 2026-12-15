---
source: src/modules/cart/tests/use-cart-focus-refresh.spec.ts
source_sha256: 1737dcb76aa04fa2eb7fc5a758f7ab17cb2501e1169846dc827bbf91b7b9c14b
context_sha256: 5505c1103ad987f09ce9570919330114c915ebaec75c143ae097dae3f580d59d
generated_at: 2026-12-14T11:06:43.224289+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/use-cart-focus-refresh.spec.ts

## Purpose
Vitest spec for the cart page's "refresh on return" behavior, implemented by `useCartFocusRefresh`. It checks that a window focus or a tab becoming visible reads the cart once, that a tab going hidden reads nothing, that a read is skipped while a write is in flight, and that no listeners remain after the page's effect scope is stopped.

## Key elements
- `wireModulesIntoCore()`: called at module load, before the tests run.
- `vi.mock('@api', ...)`: replaces the whole cart API surface (`getCart`, `addCartItem`, `checkout`, `reorder`, etc.) with `vi.fn()` stubs.
- `scope`: a module-level `EffectScope` that stands in for the cart page's setup. It is stopped and cleared in `afterEach`.
- `openPage()`: gets the `useCartStore()` store, creates an effect scope, runs `useCartFocusRefresh` inside it, and returns the store.
- `setVisibility(state)`: spies on the `document.visibilityState` getter to return `'visible'` or `'hidden'`, then dispatches a `visibilitychange` event.
- `beforeEach`: clears `localStorage`, sets a fresh Pinia, resets all mocks, and makes `getCart` resolve to `aCart([['p1', 2]])` wrapped in `answered(...)`.
- Test cases, all under `describe('coming back to the cart page')`:
  - A `focus` event triggers one `getCart` call and populates `cartItems` (length 1).
  - A visible `visibilitychange` does the same.
  - A hidden `visibilitychange` makes no `getCart` call.
  - A `focus` during an in-flight update makes no `getCart` call, and the store ends with quantity 5 once the write is answered.
  - After `scope.stop()`, neither `focus` nor a visible `visibilitychange` calls `getCart`.

## Relationships
- `src/modules/cart/composables/use-cart-focus-refresh.ts`: the unit under test. It runs inside the effect scope created by `openPage`.
- `src/modules/cart/store.ts`: supplies `useCartStore`. The tests assert on `cartItems` and use the store to start the in-flight write.
- `src/modules/cart/tests/cart-fixtures.ts`: `aCart` builds cart payloads from `[productId, quantity]` pairs.
- `src/modules/cart/tests/cart-interleave.ts`: exports `ACTIONS` and `issue(store, action)`, which start a store write that stays pending (the test uses the update action). The returned step exposes `answer(cart)` to resolve it and `settled` to await it.
- `tests/support/unit/async-answers.ts`: `answered` wraps the mocked `getCart` resolution value.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` is called at the top of the file.

## Notes
- In the write-in-flight test, `getCart` is `mockClear()`ed after `issue(...)`. This means the assertion only covers reads triggered by the focus event.
- Tests that expect no read assert synchronously, directly after dispatching the event.
- `setVisibility` uses `vi.spyOn`, and `vi.resetAllMocks()` in `beforeEach` resets mocks between cases.
