---
source: src/modules/orders/tests/cancel.spec.ts
source_sha256: 0913194a5969d72acaa915dfe4834c7bfe6a5f5ac581d4df5d34ab10432d535b
context_sha256: cc02f0530cd8353901cd834c941de6139977fb2f2a63169829e7085fad421a92
generated_at: 2026-12-14T11:56:18.141768+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/cancel.spec.ts

## Purpose
Vitest spec for the orders store's `cancelOrder` action, the store's one customer write. It mocks `orvalMutator` directly so the tests can inspect the raw request body sent. It checks that the canceled record replaces the cached order, and that the refund choice is encoded correctly in the request.

## Key elements
- **`ORDER`**: fixture built with `anOrder({ status: 'canceled' })` (from the cart module's fixtures). It is the canned response for the cancel endpoint.
- **`responses`**: canned bodies keyed by `METHOD url`. It is reset in `beforeEach` to `{ 'POST /orders/o1/cancel': ORDER }`.
- **`sent`**: records every config passed to the mocked `orvalMutator`, so tests can assert on the body and not just the URL.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator`. It pushes the config onto `sent`, looks up the response by key, and returns it via `parseOrvalFixture`.
- **`describe('cancelOrder')`**: checks that `store.orders.o1.status` is `'canceled'` after the call, which shows the canceled record replaced the cached one.
- **`describe('cancelOrder — the operator choosing what happens to the money')`**:
  - `cancelOrder('o1')` sends no body (the test asserts `toBeUndefined()` on the sent `data`). An absent body means the API's default customer cancel, and sending `{ refund: true }` would state a preference the caller never gave.
  - `cancelOrder('o1', false)` sends `{ refund: false }`.
  - `cancelOrder('o1', true)` sends `{ refund: true }`.
  - The last two cases validate the body with `contractRequest(schemas.CancelOrderByIdBody, ...)`.

## Relationships
- **`src/modules/orders/store.ts`**: provides `useOrdersStore`, the unit under test. The spec calls `cancelOrder` and reads `orders`.
- **`tests/support/unit/orval-fixture-schema.ts`**: provides `parseOrvalFixture`, which shapes the mocked response for the method and URL, and `contractRequest`, which parses the sent body against a contract schema.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at module load, before the tests run.

## Notes
- Each test sets up a fresh Pinia and clears the mocks and the `sent` log in `beforeEach`.
- The tests return promises instead of using `async`/`await`.
- The file header says a payload-less 200 response cannot reach this store. `orvalMutator` validates responses against their contract schema in every mode except vitest. That behaviour is covered by `http-validate-responses.spec.ts`, not here.
