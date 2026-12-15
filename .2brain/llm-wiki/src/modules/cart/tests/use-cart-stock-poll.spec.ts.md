---
source: src/modules/cart/tests/use-cart-stock-poll.spec.ts
source_sha256: 40f8ec9bd9121f2b833dec944dc2c75dce98923cbae413127f03a32601987e3f
context_sha256: 35550f730d25610c22295980b8b129c3393fbbe3cdda85f316fd908b766559ab
generated_at: 2026-12-14T11:07:00.209836+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/use-cart-stock-poll.spec.ts

## Purpose
Vitest spec for `useCartStockPoll`, the cart page's opt-in stock poll. It runs with fake timers against the real Pinia cart store and a mocked `@api`. It checks when polling starts, pauses and stops, and how it behaves alongside the shopper's own cart writes.

## Key elements
- **`KNOB`** (`VITE_CART_STOCK_POLL_SECONDS`): the env variable that enables polling. Tests set it with `vi.stubEnv`.
- **`scope`**: an `EffectScope` that stands in for the cart page's setup. `afterEach` stops it.
- **`visibility`**: the value returned by a spy on `document.visibilityState`.
- **`signedIn()`**: calls `signInForTest()`, then `signInAs('u1')`.
- **`openPage()`**: creates the store and runs `useCartStockPoll` inside a new effect scope. It returns the store.
- **`setVisibility(next)`**: updates `visibility`, dispatches `visibilitychange`, then awaits `nextTick`.
- **`passSeconds(n)`**: wraps `vi.advanceTimersByTimeAsync(n * 1000)`.
- **Test groups:**
  - **The knob:**
    - Unset, empty, `0`, negative, non-numeric and fractional values set no timer, no `visibilitychange` listener and make no `getCart` call.
    - A positive whole number polls every N seconds.
    - A runtime `__APP_CONFIG.CART_STOCK_POLL_SECONDS` overrides the build env value.
    - The poll does not read the cart on open.
    - The poll's response is written to the store, so `quantityAvailable` updates.
  - **Signed-in only:**
    - Guests are never polled.
    - Logout stops polling permanently, even after a later sign-in.
    - An account switch stops it.
    - Scope stop clears the timer and removes the visibility listener.
  - **Hidden tab:**
    - Polling pauses while the tab is hidden.
    - Becoming visible triggers one re-read, then the interval resumes.
    - A page opened in a hidden tab does not poll until it becomes visible.
    - A repeated `visible` event does not trigger a re-read.
  - **Alongside writes:**
    - A tick is skipped while a write is in flight, and polling resumes at the next tick after the write answers.
    - A stale poll answer arriving after a write does not overwrite the write's result.
    - A slow read is not overlapped by a second read.
    - A failed read is survived, and the next tick tries again.

## Relationships
- Tests `useCartStockPoll` from `../composables/use-cart-stock-poll` and drives the real `useCartStore` from `../store`, checking `cart` and `cartItems`.
- Imports `aCart` from `cart-fixtures.ts` to build cart responses.
- Imports `ACTIONS`, `issue` and `signInAs` from `cart-interleave.ts`. `issue` starts an in-flight write against the store, and `signInAs` signs a viewer in or out.
- Imports `gate`, `answered` and the `Answer` type from `tests/support/unit/async-answers.ts` to build controllable promises for `getCart`.
- Imports `signInForTest` from `tests/support/unit/fake-session.ts` and calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` at module load.
- Mocks every cart function exported by `@api`, and uses `getCart` as the polled call.

## Notes
- `beforeEach` uses fake timers, clears `localStorage`, creates a fresh Pinia and calls `vi.resetAllMocks()`. It then re-stubs `getCart` to resolve a cart with `p1` ×2.
- Tests assert on `vi.getTimerCount()` to prove that no timer is left running.
- After a visibility change, the tests flush with `vi.advanceTimersByTimeAsync(0)` before checking `getCart` calls.
