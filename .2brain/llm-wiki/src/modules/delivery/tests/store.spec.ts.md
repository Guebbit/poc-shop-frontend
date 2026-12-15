---
source: src/modules/delivery/tests/store.spec.ts
source_sha256: f27e1140ab5399a80cdfefbaab14654640c55a32a352965733c22d8ed5391fe5
context_sha256: c5b12ada23217e35520db5ce7f53b1a8e64b5386f3914104a155ca0d0aaad06c
generated_at: 2026-12-14T11:13:38.920637+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/tests/store.spec.ts

## Purpose
Unit spec for the delivery Pinia store (`useDeliveryStore`). It mocks the HTTP transport (`orvalMutator`) with canned responses and pins these behaviors: the methods list mirrors the API; the fulfillment read fills both lists, and empty lists are a valid answer; every write sends the body the contract accepts and then re-reads the order's fulfillment; failures still reject.

## Key elements
- **`METHODS`**: fixture delivery methods. `standard` has a free-above threshold and is untracked. `express` is flat-rate and tracked.
- **`responses`**: a per-test map of canned replies keyed `METHOD /url`. It is rebuilt in `beforeEach` with defaults for methods, shop, fulfillment orders, shipments, and the write endpoints (ship, fulfill, hold, release, update shipment, deliver, mark-lost, order process).
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator`.
  - No canned entry rejects with a 404.
  - An `Error` rejects with a 500.
  - A `Declined` object (`status`, `code`, `message`) rejects with the API's error code.
  - Anything else resolves through `parseOrvalFixture`.
- **`rejectWith` / `isDeclined` / `Declined`**: build and detect the reject envelope. The envelope comes from `aProblem` and is the only rejection shape the store catches.
- **`sentBody(method, url)`**: reads the `data` a write was sent with from the mocked transport's calls.
- **`keyOfFirstCall()`**: reads the `Idempotency-Key` header from the first mocked call.
- **Test groups**:
  - `fetchMethods`: lists the methods, sends no query params, and exposes `shipToCountries` (`['IT']`, from `GET /shop`).
  - `fetchFulfillmentForOrder`:
    - It fills `fulfillmentOrders` and `shipments`.
    - Two empty lists mean nothing to ship yet.
    - A 500 rejects instead of being read as "nothing to ship".
    - If one of the two reads fails, the previous state is kept.
  - `process`: resolves to `undefined` and leaves the lists untouched.
  - `ship`: sends only the given fields, checked with `contractRequest` against `schemas.ShipFulfillmentOrderBody`. It then re-reads the order's fulfillment, and it rejects on a refusal.
  - Idempotency-Key on `ship` and `fulfill`: a key is sent, and a fresh one follows a success. The next test is about reusing a key when the first attempt never arrived. The visible content cuts off partway through it.

## Relationships
- **`src/modules/delivery/store.ts`**: the subject under test, via `useDeliveryStore`.
- **`src/modules/delivery/tests/delivery-fixtures.ts`**: supplies `aFulfillmentOrder`, `aPreorderFulfillmentOrder`, `aPreorderSummary`, and `aShipment`.
- **`tests/support/stub.ts`**: provides `asStub`.
- **`tests/support/unit/fixtures.ts`**: provides `aProblem`, used to build rejection envelopes.
- **`tests/support/unit/orval-fixture-schema.ts`**: provides `parseOrvalFixture` (validates canned responses), `contractBody` (builds the `ProcessOrderResponse` fixture), and `contractRequest` (validates sent bodies against schemas from `@api/schemas`).
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at module load.

## Notes
- Fresh Pinia and `vi.clearAllMocks()` run in `beforeEach`. To simulate a failure, replace an entry in `responses` with an `Error`, which becomes a 500.
- Some imports (`nextTick`, `flushPromises`, `useSessionStore`, `asStub`, the preorder fixtures) are not used in the visible portion of the file.
