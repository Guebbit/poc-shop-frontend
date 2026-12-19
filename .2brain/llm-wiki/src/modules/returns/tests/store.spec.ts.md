---
source: src/modules/returns/tests/store.spec.ts
source_sha256: 527d5dc476ce211246691c9e30bc65ae1e7d9c91aa21efee031265fa52300087
context_sha256: 6c89ce7b0d05d6669e948dcdfb654af0632dc2a6c69d82940ef556bbd05919af
generated_at: 2026-12-19T11:42:34.582256+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/store.spec.ts

## Purpose
Vitest unit spec for the returns Pinia store (`useReturnsStore`) run against a mocked HTTP transport (`orvalMutator`). It checks what each store call sends (URL, body, headers), what it returns, and how the cache is updated. Request bodies are validated against the API contract's own request schemas, so drift between the store and the contract fails here instead of as a 422 in production.

## Key elements
- **`responses`**: a map of canned response bodies keyed by `METHOD url`. The mock reads from it.
- **`sent`**: a log of every request the store made (`url`, `method`, `data`, `params`, `headers`), so tests can assert on bodies and headers as well as URLs.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator`. It records the call, then resolves with `parseOrvalFixture(method, url, responses[key])`.
- **`keysSeen()`**: collects the `Idempotency-Key` header from every transport call, including rejected ones.
- **`beforeEach`**: installs a fresh Pinia, clears mocks, and resets `sent` and `responses`.
- **Test groups:**
  - `openReturn`:
    - Reports the return and caches it.
    - Handles a withdrawal before dispatch, which is closed at birth with no lines.
    - Sends an `Idempotency-Key`.
    - Never reuses a key from another order.
    - Runs the shared keyed-write cases.
  - Empty-response handling: when the transport returns `undefined`, `openReturn` reports nothing and caches nothing, and `fetchOrderReturns` answers `[]`.
  - Staff moves:
    - `approve` replaces the cached record.
    - `decline` sends the reason code, plus the message only when one is given.
    - `receive` sends `handlingDeduction` and an `Idempotency-Key`, and never reuses a key from another return.
  - `recordProof`: posts to `/returns/r1/proof-of-sending` and mirrors the return with its proof.
  - `close` and `cancel`:
    - Post an optional note and mirror the resulting status.
    - Send no body at all when there is no note.
  - `fetchOrderReturns`: sends `params: { orderId }` and caches nothing, because a list item would stand in for the full return.
  - `fetchReturnOptions`: asks for one order and answers the server's own counts. The visible content cuts off partway through this test.

## Relationships
- **`src/modules/returns/store.ts`**: the subject under test (`useReturnsStore`).
- **`src/infrastructure/http/index.ts`**: its `orvalMutator` export is mocked and inspected.
- **`src/modules/returns/tests/return-fixtures.ts`**: supplies `aReturn` and `aReturnListItem` builders for canned responses.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at module load, before the tests run.
- **`tests/support/unit/keyed-write-cases.ts`**: `keyedWriteCases(...)` supplies the shared idempotency-key cases for `openReturn` and `receive`.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` validates mocked responses, and `contractRequest` validates sent bodies against the generated `@api/schemas` (`CreateReturnBody`, `DeclineReturnBody`, `ReceiveReturnBody`, `RecordProofOfSendingBody`, `CloseReturnBody`, `CancelReturnBody`).

## Notes
- Tests return promises (`.then` chains) rather than using `async`/`await`.
- Mutating moves are expected to replace the cached record with the server's response. `fetchOrderReturns` deliberately does not cache.
- A rejected request is simulated with `mockRejectedValueOnce({ status: 0 })`. The tests use this to check that a key kept after a failure is not reused for a different order or return.
