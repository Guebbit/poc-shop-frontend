---
source: src/modules/cart/tests/store-stock-poll.spec.ts
source_sha256: 1ea7c363de9b8d27164692cbdb70bbf7380f4de504b7fb4ea893cec34c340cff
context_sha256: 22a33c0320bc7e94299ff86bb77fd5f22dda0aee53ca0b2ca4962a526f0eec64
generated_at: 2026-12-14T11:06:05.528528+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/store-stock-poll.spec.ts

## Purpose
Vitest spec for the cart store's background read, `pollCart`. It verifies that a poll refreshes the cart (including each line's stock answer) without toggling `loading` or touching the merge report. It also verifies that a poll never lets a stale answer win: it yields to in-flight writes and other polls, and drops answers that a fresher call overtook or that were meant for a previous user.

## Key elements
- `wireModulesIntoCore()` is called at import time, and `@api` is mocked with `vi.fn()` stubs for all cart endpoints (`getCart`, `updateCartItemByProductId`, `deleteCartItemByProductId`, etc.).
- `freshStore` / `disposeAll` come from `trackStores()`. Stores are created per test and disposed in `afterEach`.
- `serverHolds(cart)` makes the next `getCart` resolve with `answered(cart)`.
- `beforeEach` clears `localStorage`, installs a new Pinia, and calls `vi.resetAllMocks()`.
- `describe('what a poll does')` covers these behaviours:
  - The poll replaces the cart, so a line that turns short shows up in `cartItems`.
  - `loading` stays `false` before and after the poll.
  - `mergeReport` is left unchanged.
  - A server failure rejects and leaves the cart as it was.
  - A poll can run again after a failure.
- `describe('a poll yields to anything fresher')` covers these behaviours:
  - No `getCart` call is made while a write is on the wire, and polling resumes once that write answers.
  - A second poll made while one is out resolves to `undefined` without calling `getCart` again.
  - The poll's answer is dropped when a write, a removal, or an explicit `fetchCart` started after the poll left.
  - The poll's answer is dropped when a write both started and finished while the poll was out.
  - An answer meant for a user who has since signed out is dropped, leaving `cart` `undefined`.

## Relationships
- `cart-fixtures.ts` provides `aCart(lines, ?, unavailableIds)`, which builds the `CartResponse` values used as server answers and expectations.
- `async-answers.ts` provides `gate` (a manually resolvable promise), `answered` (wraps a value as an API response), and the `Answer` type. Together they hold a `getCart` call open and release it at a chosen moment.
- `cart-interleave.ts` provides `ACTIONS`, `issue` (starts a write and returns handles with `answer` and `settled`), and `signInAs` (switches the signed-in user, or signs out when called with no argument).
- `track-stores.ts` provides `trackStores()`, which creates and disposes stores.
- `wire-modules.ts` provides `wireModulesIntoCore`, called once at module load.

## Notes
- Several tests rely on ordering. The poll is started first and left pending, a fresher call is made and finishes, and only then is the poll's gate resolved. This tests that the older answer is discarded.
- `getCart` is mocked with `mockReturnValueOnce` in the explicit-read test so the poll and `fetchCart` get different answers.
