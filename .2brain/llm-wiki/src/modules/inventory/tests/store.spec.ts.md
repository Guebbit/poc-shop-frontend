---
source: src/modules/inventory/tests/store.spec.ts
source_sha256: 1b5543bc81042609dd9ffb4ee27993eac9fc87256b7d109bcd3711dcc4cac453
context_sha256: 306c0579fb2c1faf939687d6ab4df583ec902f0450254c6f30f37e1ab08554cb
generated_at: 2026-12-14T11:21:14.821320+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/store.spec.ts

## Purpose
Unit spec for the inventory Pinia store (`useInventoryStore`), with the HTTP transport mocked. It pins three behaviours: reads replace the whole list with what the API answered; writes reload the views they changed before answering; and the order of those reloads is asserted (the movements ledger reloads before the levels board).

## Key elements
- **Transport mock**: `vi.mock('@/infrastructure/http')` replaces `orvalMutator`. It looks up a canned response in `responses` by `METHOD /path` and validates it with `parseOrvalFixture`. `responses` is rebuilt in `beforeEach` with fresh Pinia and cleared mocks.
- **`MOVEMENT`, `LEVEL`**: fixture rows for the ledger and the stock board.
- **`requestedUrls()`**: lists the URLs requested so far, in call order. Used to assert reload sequences.
- **`allowancePage()`**: builds one page of preorder allowances that claims a second page exists.
- **`keyOfFirstCall()`**: reads the `Idempotency-Key` header of the first transport call.
- **`rejectNextWrite(status, code)`**: queues a rejection with the API error envelope, built with `aProblem`.
- **Test groups**:
  - `fetchMovements`:
    - replaces the ledger;
    - passes `productId` as a query param;
    - takes `movementsTotal` from `meta.totalItems`, not the row count;
    - repeats the last query when called with no arguments.
  - `fetchLevels`: replaces the board.
  - `fetchPreorderLevels`: replaces the allowances, and reads pages (`pageSize` 100) in order until the last.
  - `setLimit`: PATCHes the level, then reloads `/inventory/levels`, and returns the level.
  - `receive`: returns the level, then reloads movements and then levels. The request body is `{ quantity, note? }`.
  - Idempotency-Key tests (`receive` and `adjust`):
    - a key is sent, and a fresh one follows a success;
    - the same key is reused after a retryable failure, such as a network error.
  - A `describe.each` over receipt and adjustment, which uses `rejectNextWrite`. Its body is cut off in the visible content.

## Relationships
- **`src/infrastructure/http/index.ts`**: `orvalMutator` is mocked here, and the spec inspects its recorded calls to assert URLs, params, bodies and headers.
- **`tests/support/stub.ts`**: imports `asStub`.
- **`tests/support/unit/fixtures.ts`**: provides `aProblem`.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` runs at load time to register modules with the core.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` checks canned responses against the API contract. `contractRequest` checks request bodies against the generated API request-body schemas.
- **`src/modules/inventory/store.ts`**: the store under test (`useInventoryStore`).

## Notes
- Canned responses are validated against the real contract schemas. A comment records that a fixture was once missing the required `totalPages`.
- The multi-page preorder test uses `mockImplementationOnce`, so the file-wide mock applies again to later tests.
- Idempotency-key reuse is exercised by making `responses[...]` undefined and rejecting once, then restoring the response for the retry.
