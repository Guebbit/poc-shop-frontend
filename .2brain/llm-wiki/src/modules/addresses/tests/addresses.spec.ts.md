---
source: src/modules/addresses/tests/addresses.spec.ts
generated_at: 2026-12-19T11:18:22.634173+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/tests/addresses.spec.ts

## Purpose
Vitest unit tests for `useAddressesStore`. Only the transport (`orvalMutator`) is mocked, so the store's real fetch-after-write logic runs. The tests pin two invariants: the book always has exactly one default, and the local list is replaced by a reload after every write rather than patched locally. A second suite checks that the book is cleared when the signed-in person changes.

## Key elements
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a default that answers with `{ addresses: [] }`. The answer goes through `parseOrvalFixture`.
- **`lastRequest()`**: returns the axios config (`url`, `method`, `data`) of the most recent `orvalMutator` call. It throws if there was none.
- **`respondWithBook(addresses, written?)`**: sets up the mock to answer like the contract. GET returns `{ addresses }`, DELETE returns nothing (204), and any other write returns `written`. Every answer is validated by `parseOrvalFixture`.
- **`requestLog()`**: returns the ordered list of `"METHOD url"` strings for all transport calls.
- **`describe('useAddressesStore')`**: uses the `HOME` (default) and `WORK` fixtures. Cases:
  - starts empty;
  - `fetchAddresses` stores and returns the book;
  - `addAddress` does POST then GET;
  - `updateAddress` does PATCH `/account/addresses/a1` then GET;
  - `setDefaultAddress` does PUT `/account/addresses/a2/default` then GET;
  - `removeAddress` does DELETE then GET, and shows the server-promoted default.
- **`describe('the address book of the person who left')`**: uses `person(id)`, a stub `SessionViewer`, and `bookOfA()`, a one-entry fixture. Cases:
  - the book is cleared when the viewer's id changes, but kept when only the email changes;
  - a read still in flight when the person leaves is discarded;
  - the reload of a write still in flight when the person leaves is discarded.

## Relationships
- `src/modules/addresses/stores/addresses.ts`: the store under test (`useAddressesStore`).
- `src/infrastructure/http/index.ts`: provides `orvalMutator`, which is mocked and inspected.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture(method, url, body)` checks each mocked answer against the operation's schema.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` runs at import time, before the mock is declared.
- `tests/support/stub.ts`: `asStub` builds partial `SessionViewer` objects.

## Notes
- Each test builds a fresh Pinia and calls `vi.clearAllMocks()` in `beforeEach`.
- The tests use promise chains and return the promise rather than `async/await`.
- The stale-response tests use `Promise.withResolvers` to hold a request open. They switch viewer, then resolve the late promise and assert that `addresses` stays `[]`.
- The session tests import `useSessionStore` from `@/infrastructure/session.ts` and call `setViewer`. They rely on `nextTick()` afterwards so the store's reaction to the viewer change runs.
- The `removeAddress` test asserts that the client does not guess the new default and only shows what the reload returns.
