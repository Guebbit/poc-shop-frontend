---
source: src/modules/cart/tests/store-add-key.spec.ts
source_sha256: 3f94c2b52051d80c632482b05a31c3efd87081a14dd4993e1de558b77495f6dd
context_sha256: 22a33c0320bc7e94299ff86bb77fd5f22dda0aee53ca0b2ca4962a526f0eec64
generated_at: 2026-12-14T11:05:00.329921+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/store-add-key.spec.ts

## Purpose
Vitest spec verifying the `Idempotency-Key` behavior of the cart store's `addCartItem` and `reorder` actions (backing `POST /cart/items` and `POST /cart/reorder`). A lost answer must resend the same key so the retry replays; any answer must mint a fresh key so a second click counts as a new intent.

## Key elements
- `wireModulesIntoCore()` – called at module load to wire modules into core before tests run.
- `vi.mock('@api', ...)` – replaces the API client with `vi.fn()` stubs (`getCart`, `addCartItem`, `reorder`, `checkout`, `mergeCart`, etc.).
- `freshStore` / `disposeAll` – from `trackStores()`; `freshStore()` creates a tracked cart store and `afterEach` calls `disposeAll()`.
- `beforeEach` – clears `localStorage`, sets a new active Pinia, and resets all mocks.
- `keysSent(calls)` – extracts the `Idempotency-Key` header from each recorded mock call's options, in order.
- `describe('addCartItem')`:
  - Same key is resent after a lost answer, and a different key is used after a successful answer (first / retry / second click).
  - A different product (`p2`) uses its own key, distinct from `p1`'s.
- `describe('reorder')` – same lost-answer/retry/second-click key assertions for `store.reorder('o1')`.

## Relationships
- `cart-fixtures.ts` – supplies `aCart([...])` to build cart responses.
- `async-answers.ts` – supplies `lostAnswer()` (rejected call) and `answered(...)` (resolved response) for the mocks.
- `cart-interleave.ts` – supplies `signInAs('u1')`, called before each store action.
- `track-stores.ts` – supplies `trackStores()` for store creation and cleanup.
- `wire-modules.ts` – supplies `wireModulesIntoCore()`.

## Notes
- Each test calls the action, swallows the first rejection via `.catch(() => undefined)`, then calls again to simulate the retry. The `addCartItem` and `reorder` "same key" tests also make a third call to simulate a second click.
- Keys are compared by `toBe` / `not.toBe` on the `Idempotency-Key` header, so the tests assume the store passes `{ headers: { 'Idempotency-Key': ... } }` as the call's second argument.
