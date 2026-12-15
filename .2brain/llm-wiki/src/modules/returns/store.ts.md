---
source: src/modules/returns/store.ts
source_sha256: 29eaf438e10918b0b75f29a57c3e3527e30e8b85108b9f27de4a927c18ed27b9
context_sha256: ec00b9dae48237f333fc0879a4fd3c9932f7512cac4045baa02494870fc4a7e7
generated_at: 2026-12-14T12:36:58.026610+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/store.ts

## Purpose
Pinia store (`useReturnsStore`) for the returns module. It provides a paginated search and a by-id read, built on the toolkit's `useStructureCrudApi`. It also adds hand-written actions for the endpoints that are moves rather than plain record edits: open (the withdrawal button), approve, decline, receive, record proof, close and cancel. Which move is available on a return comes from the server's `actions`, never from this store.

## Key elements
- **`useReturnsStore`**: the only export. It is a setup-style store with id `'returns'`.
- **`useStructureCrudApi` wiring**: `search` calls `listReturns` with page, pageSize and the filters `orderId`, `status`, `reason` and `proofOfSending`. `get` calls `getReturnById`. It uses `resourceKey: 'returns'` and the shared `queryClient`. It deliberately has no `create`, `update` or `remove`.
- **Re-exported toolkit state**: `returns` (dictionary), `returnsList`, `currentReturn`, `filters`, `loading`, `pageCurrent`, `pageSize`, `pageTotal` and `pageItemList`.
- **Re-exported toolkit actions**: `fetchPaginationReturns`, `watchSearchReturns`, `fetchReturn` and `watchReturn`.
- **`openReturn(request)`**: calls `createReturn` (`POST /returns`) with an idempotency key per `orderId`, then adds the result to the cache. A withdrawal before dispatch also cancels the order server-side, and the return comes back already `closed`.
- **`fetchOrderReturns(orderId)`**: reads up to 50 list items for one order. It bypasses the paginated list and does not cache the rows. It returns `[]` when there is no response.
- **`fetchReturnOptions(orderId)`**: reads what the order can still send back or cancel (`getReturnOptions`). The answer is not cached.
- **`approve`, `decline`, `receive`, `recordProof`, `close`, `cancel`**: each calls its API function through `updateTarget`, so the returned record replaces the cached one.
  - `decline` takes a reason code and an optional message.
  - `receive` takes an optional body (handling damage).
  - `recordProof` takes the document date, carrier and reference.
  - `close` and `cancel` take an optional audit-log `note`.

## Relationships
- **`@api`**: all HTTP calls (`listReturns`, `getReturnById`, `createReturn`, `approveReturn` and the others) come from here. The types come from `@types`.
- **`@guebbit/vue-toolkit`**: supplies `useStructureCrudApi`.
- **Components and views** in the module use this store. They are `ReturnRequestForm`, `ReturnStaffActions`, `CancelRemainderDialog`, `RecordWithdrawalDialog`, `WithdrawalPanel` and `ReturnTarget.vue`. `src/modules/returns/index.ts` is also a neighbor. I can't confirm from this file which actions each one calls.
- **Tests**: `src/modules/returns/tests/store.spec.ts` covers the store directly. The component and view specs in the same folder are also neighbors.

## Notes
- Idempotency keys are held in two separate sets (via `useIdempotencyKeys` and `sendKeyed` from the infrastructure HTTP layer). `openReturn` keys per order, and `receive` keys per return. A lost connection resends the same key, and any answer mints a fresh one.
- `receive` is step-up gated, so the http layer may prompt for the password before it resolves. `recordProof` and `close` are also described as step-up gated.
- `fetchOrderReturns` and `fetchReturnOptions` skip the cache on purpose. Rows from the list are list items, and caching one would stand in for the whole return. Options change with every shipment.
- `openReturn` and `fetchReturnOptions` can resolve with `undefined` if the toolkit's read wrapper returns no response.
- The cache holds `Return | ReturnListItem`, so a cached record may be only a list-item summary.
