---
source: src/modules/returns/tests/store.spec.ts
generated_at: 2026-12-14T12:39:38.869251+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/store.spec.ts

## Purpose
Vitest unit tests for the returns Pinia store (`useReturnsStore`) running against a mocked HTTP transport (`orvalMutator`). They check what each store call sends (URL, body, headers), which return an `openReturn` call reports, and that staff moves replace the cached record with the server's answer. Request bodies are validated against the API contract's own request schemas, so drift in what the store sends fails in tests rather than as a 422 in production.

## Key elements
- **`orvalMutator` mock**: `vi.mock('@/infrastructure/http')` replaces the transport. It records each call into `sent` (url, method, data, params, headers). It resolves with `parseOrvalFixture(method, url, responses["METHOD url"])`.
- **`responses`**: canned bodies keyed by `METHOD url`, reset in `beforeEach`.
- **`sent`**: every request the store made, used to assert bodies, params and headers.
- **`keysSeen()`**: collects the `Idempotency-Key` header of every transport call, including rejected ones.
- **`beforeEach`**: sets a fresh Pinia, clears mocks, and resets `sent` and `responses`.
- **`describe('openReturn')`**:
  - Reports and caches the created return, and checks the body against `schemas.CreateReturnBody`.
  - Covers a withdrawal before dispatch, which comes back closed with no lines.
  - Checks that an `Idempotency-Key` is sent.
  - Runs the shared `keyedWriteCases`, and checks that a key kept for one order is never reused for another.
- **`describe('when the read wrapper hands back no response')`**: when the mutator resolves `undefined`, `openReturn` returns `undefined` and `fetchOrderReturns` returns `[]`. Neither caches anything.
- **`describe('the staff moves')`**:
  - `approve` replaces the cached record.
  - `decline` sends `reason`, plus `message` only when one is given (`DeclineReturnBody`).
  - `receive` sends `handlingDeduction` and an Idempotency-Key (`ReceiveReturnBody`), runs `keyedWriteCases`, and never reuses a key across returns.
- **`recordProof`**: posts to `/returns/r1/proof-of-sending` (`RecordProofOfSendingBody`) and mirrors the proof fields into the cache.
- **`close` / `cancel`**: post an optional `note` (`CloseReturnBody` / `CancelReturnBody`), mirror the resulting status, and send no body (`data` undefined) when there is no note.
- **`fetchOrderReturns`**: sends `params: { orderId }` and caches nothing, because a list item would stand in for the full return.
- **`fetchReturnOptions`**: asks for one order and answers the server's own counts. The visible content cuts off partway through this test.

## Relationships
- `src/modules/returns/store.ts`: the unit under test (`useReturnsStore`).
- `src/infrastructure/http/index.ts`: `orvalMutator` is mocked here and also imported for `vi.mocked` assertions and one-off `mockRejectedValueOnce` / `mockResolvedValueOnce` overrides.
- `src/modules/returns/tests/return-fixtures.ts`: `aReturn` and `aReturnListItem` build the canned responses.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at module load, before the tests run.
- `tests/support/unit/keyed-write-cases.ts`: `keyedWriteCases` supplies the shared idempotency-key test cases for `openReturn` and `receive`.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates the canned responses. `contractRequest` validates the sent bodies against the `@api/schemas` request schemas.

## Notes
- Tests return promises (`.then` chains) instead of using `async`/`await`.
- The "its key" tests make the first call fail with `mockRejectedValueOnce({ status: 0 })`. They then check the second call's key differs from the first, so a key kept after a failed attempt is not reused for a different order or return.
- `close` and `cancel` assert that `sent[0].data` is `undefined` when no note is given, not an empty object.
- Fetched list items are deliberately not cached in `store.returns`.
