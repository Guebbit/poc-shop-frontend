---
source: src/modules/cart/tests/use-line-quantity.spec.ts
source_sha256: b6cb40ced7da06f196e81367eef9afd2bc84d23810bf315103595c0a00701ef1
context_sha256: fa929de3dfa2c8d8349cebc7900274f174ad801facb0a90386b5c7134f0e3c3d
generated_at: 2026-12-14T11:07:13.734890+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/use-line-quantity.spec.ts

## Purpose
Vitest suite for the `useLineQuantity` composable. It is written against the race the composable removes: the old steppers sent one request per click, and because the store replaces the whole cart with each response, the cart kept whichever answer arrived last. The tests check that the debounce fixes this without costing the visitor responsiveness or losing data.

## Key elements
- `DELAY` (400): milliseconds the fake timers advance past the debounce window.
- `makeUpdate()`: test helper returning a `vi.fn` update function that records `calls` as `[productId, quantity]` and returns deferred promises. It also returns `settleAll()` and `resolvers`, so a request can stay in flight as long as a test needs.
- `beforeEach` / `afterEach`: switch `vi.useFakeTimers()` on and off. Tests drive time with `vi.advanceTimersByTimeAsync`.
- Test groups (`describe` blocks):
  - **The race it removes:**
    - Several fast clicks send one request, for the final number.
    - Lines are debounced independently.
    - Nothing is sent before the delay elapses.
  - **What the visitor sees:**
    - `quantityOf` moves on the click, not on the round trip.
    - The line returns to the stored quantity once the API call settles.
    - A failed send calls `onError` and drops the optimistic number.
    - A step never goes below the floor of 1.
  - **The ways a debounce loses data:**
    - A click made while a request is in flight is not swallowed.
    - `flushPending()` sends on unmount instead of cancelling.
    - `forget(id)` stops a queued step from resurrecting a removed line.
  - **Checkout and clear must not race a pending step:**
    - `settle()` flushes synchronously, then waits for the request to land.
    - `settle()` resolves immediately when nothing is pending.
    - `settle()` rejects if a flushed step fails, while `onError` still fires only once.
    - An older request landing must not stop `settle()` waiting on a newer one for the same line.
    - `forgetAll()` cancels every line.
  - **Page going away:** `sendPendingKeepalive(send)` hands each outstanding step to the sender with its final quantity, and the timer does not send the same step again. The visible content also includes a test for the case where no step is waiting, but the file is cut off there.

## Relationships
- Imports `useLineQuantity` from `../composables/use-line-quantity`. It calls it as `useLineQuantity(update, onError, delay)`, and the API it uses is `stepQuantity`, `quantityOf`, `flushPending`, `forget`, `forgetAll`, `settle` and `sendPendingKeepalive`.
- `guest-cart.property.spec.ts` and `tests/unit/scripts/e2e/cypress-spec-globs.spec.ts` are listed as graph neighbors. Nothing in the visible content references them directly.

## Notes
- Fake timers are used on purpose: a real 400ms wait would make the suite slow and flaky.
- Test comments name the specific bug each assertion guards against, such as unconditionally clearing the pending or `inFlight` entry on settle. Keep them when editing.
- Several tests return `advanceTimersByTimeAsync(...).then(...)` instead of using `async`/`await`. Both styles are valid in this file.
