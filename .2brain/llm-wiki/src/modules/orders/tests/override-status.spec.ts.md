---
source: src/modules/orders/tests/override-status.spec.ts
source_sha256: 6d85977cad2bfbbca8f1e8704466ecd32aaeb52d3707de7b010651425a3eb9c1
context_sha256: cc02f0530cd8353901cd834c941de6139977fb2f2a63169829e7085fad421a92
generated_at: 2026-12-14T12:00:42.733507+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/override-status.spec.ts

## Purpose
Vitest spec for the orders store's `overrideStatus` action, which is the operator's manual correction path for `shipped`/`delivered`. It mocks `orvalMutator` directly so the tests can inspect the raw request body. It pins two behaviors: `to` and `reason` reach the request body unchanged, and the corrected record replaces the cached one.

## Key elements
- **`ORDER`**: fixture built with `anOrder({ status: 'shipped' })` (from `src/modules/cart/tests/cart-fixtures.ts`). The mocked endpoint returns it.
- **`responses`**: canned response bodies keyed by `METHOD url`. `beforeEach` resets it to `{ 'POST /orders/o1/override-status': ORDER }`.
- **`sent`**: array of every config passed to the mutator, reset in `beforeEach`. It lets tests assert on the request body and not only the URL.
- **`vi.mock('@/infrastructure/http', ...)`**: replaces `orvalMutator`. The mock records each config in `sent`, builds the `METHOD url` key, and resolves with `parseOrvalFixture(method, url, responses[key])`.
- **`beforeEach`**: sets a fresh Pinia, clears mocks, and resets `sent` and `responses`.
- **Tests** (in `describe('overrideStatus')`):
  - *Request body*: calls `store.overrideStatus('o1', 'shipped', 'carrier scan never arrived')`. It then checks that `sent[0].data`, passed through `contractRequest(...)` against `schemas.OverrideOrderStatusBody` (from `@api/schemas`), equals `{ to: 'shipped', reason: 'carrier scan never arrived' }`.
  - *Cache replacement*: after the same call, `store.orders.o1?.status` is `'shipped'`.

## Relationships
- **`src/modules/orders/store.ts`**: provides `useOrdersStore`, the unit under test (`overrideStatus` and the `orders` cache).
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called once at module load, before the mock and tests.
- **`tests/support/unit/orval-fixture-schema.ts`**: supplies `parseOrvalFixture`, which the mock uses to shape the canned response. It also supplies `contractRequest`, which validates the sent body against a schema.

## Notes
- It uses the same transport-mocking approach as `cancel.spec.ts`, per the header comment.
- Both tests return the promise chain instead of using `async`/`await`.
- The mocked response is always a `shipped` order. The cache test therefore only shows that the returned record ends up in `store.orders.o1`. It does not show a status change from some other prior value.
