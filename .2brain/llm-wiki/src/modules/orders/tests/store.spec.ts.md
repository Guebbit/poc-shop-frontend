---
source: src/modules/orders/tests/store.spec.ts
generated_at: 2026-12-14T12:02:52.995984+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/store.spec.ts

## Purpose
Unit tests for `useOrdersStore` (`../store`). The `@api` client module is mocked directly, and the store's actions are exercised against canned responses. The file's own logic under test is `fetchInvoice`, the one call that returns a binary Blob instead of a JSON envelope. Checkout is deliberately not covered here. `POST /cart/checkout` empties the cart, so `useCartStore` owns it and `src/modules/cart/tests/store.spec.ts` tests it.

## Key elements
- **Fixtures**
  - `ORDER`: built with `anOrder`.
  - `ROW`: an order list item built with `anOrderListItem`.
  - `INVOICE`: a PDF `Blob`.
  - `TIMELINE` and `TIMELINE_PAGE`: timeline entries and the page that wraps them.
  - `CREDIT_NOTES`: credit-note list items.
  - `EMPTY_PAGE`: an empty paginated envelope whose `meta` includes `totalPages`, because the store's `search` reads it for `pageTotal`.
- **`RESPONSES`**: every JSON answer, wrapped once with `contractResponse(schemas.<Op>Response, …)` so it is checked against the generated response schema. The covered operations are list, search, get, update, delete, hard-delete, restore and billing correction. The invoice Blob has no schema, so it is not in this object.
- **`vi.mock('@api', …)`**: replaces every orders client function with a `vi.fn` that resolves a default answer. `exportOrders` resolves a CSV `File`. `OrderSortItem` is also stubbed, because the store reads that sort enum to drop a sort the API would refuse.
- **`searchAnswers(status)`**: queues one search response containing a single row with the given status.
- **`describe('useOrdersStore')`**: each test starts with a fresh Pinia and `vi.clearAllMocks()`.
  - `fetchOrders`: reads `items` out of the paginated envelope. The test uses a non-empty page so it can tell "read the items" from "read nothing".
  - `fetchPaginationOrders`: defaults to page 1 and size 10, and passes an explicit page and size through. Both calls go through `searchOrders`.
  - Merging a list row over a cached order: the merge unsets a list field the row omits (`paidAt`) and keeps a detail-only field (`userId`).
  - A list row that disagrees with a freshly read order, such as a changed status: the next `fetchOrder` hits `getOrderById` again. A row that agrees with the cached order is served from the cache with no refetch.
  - `updateOrder`: sends the id in the path and `{ email }` in the body. It validates the body against `schemas.UpdateOrderByIdBody` with `contractRequest`.
  - `correctBillingAddress`: sends the whole address, including the VAT number. It caches the returned order. It also bumps `documentsRevision`, and the test uses fake timers to check a second documents re-read after the reissue lands. The visible part of the file ends partway through this test.

## Relationships
- **`src/modules/orders/store.ts`**: the system under test, `useOrdersStore`.
- **`src/modules/orders/tests/order-fixtures.ts`**: provides `anOrderListItem` for list rows.
- **`tests/support/unit/orval-fixture-schema.ts`**: provides `contractRequest` and `contractResponse`. These check fixtures and request bodies against the generated `@api/schemas` (Orval) schemas.

## Notes
- Fixtures are validated against the real generated response schemas, so a fixture that drifts from the API contract fails here.
- `updateOrder` is tested with `email` only, because that is the only field `UpdateOrderByIdRequest` carries. `status` is not one of its fields.
- Several tests cast `contractResponse(...)` results `as never` to feed `mockResolvedValueOnce`.
- Some mocked endpoints return raw values instead of validated envelopes: `listOrderCreditNotes` returns `{ items }`, `getOrderTimeline` returns `TIMELINE_PAGE`, and `addOrderNote` returns the first timeline entry.
- `anOrder` is imported from the cart module's test fixtures (`@/modules/cart/tests/cart-fixtures.ts`), not from the orders fixtures.
