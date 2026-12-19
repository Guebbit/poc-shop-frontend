---
source: src/modules/orders/tests/store.spec.ts
generated_at: 2026-12-19T11:33:52.396799+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/store.spec.ts

## Purpose
Vitest unit tests for `useOrdersStore` (`../store`). The `@api` client module is mocked wholesale, and the store's actions run against canned responses. The file's own doc comment says the one piece of repo-specific logic is `fetchInvoice`, whose payload is a binary Blob rather than a JSON envelope. Checkout is deliberately not covered here. `POST /cart/checkout` empties the cart, so `useCartStore` owns it and `src/modules/cart/tests/store.spec.ts` tests it.

## Key elements
- **Fixtures**
  - `ORDER` is built with `anOrder(...)`.
  - `ROW` is built with `anOrderListItem(...)`.
  - `INVOICE` is a PDF `Blob`.
  - `TIMELINE`, `TIMELINE_PAGE`, `CREDIT_NOTES` and `EMPTY_PAGE` are the other fixtures. `EMPTY_PAGE` carries a real `PaginationMeta` shape because the store reads `meta.totalPages` for `pageTotal`.
- **`RESPONSES`**: each JSON answer is wrapped with `contractResponse(schemas.<Op>Response, ...)`, which checks it against the generated response schema once. The invoice is a Blob and has no schema.
- **`vi.mock('@api', ...)`**: replaces every orders endpoint with a `vi.fn` that resolves a default answer. Endpoints covered include list, search, get, update, delete, hard-delete, restore, invoice, credit notes, timeline, notes, create, billing-address correction and export. It also supplies an `OrderSortItem` enum, which the store reads to drop a sort the API would refuse.
- **`searchAnswers(status)`**: queues a one-row search answer with the given status.
- **Test groups** (`describe` blocks visible in the provided content):
  - `fetchOrders`: reads `items` out of the paginated envelope.
  - `fetchPaginationOrders`: defaults to page 1 and size 10, and passes an explicit page and size through. Both go through `searchOrders`.
  - A list row merged over a cached order: fields the row omits are unset, and detail-only fields such as `userId` are kept.
  - A list row that disagrees with a freshly read order: `fetchOrder` re-reads from the API. If the row agrees, the cached order is served.
  - `updateOrder`: sends the id in the path and `{ email }` in the body. The body is checked with `contractRequest(schemas.UpdateOrderByIdBody, ...)`.
  - `correctBillingAddress`:
    - It sends the whole address, VAT number included, and caches the returned order.
    - It bumps `documentsRevision` (using fake timers) so the documents are read again, with a second refresh after the reissue.

## Relationships
- `src/modules/orders/store.ts`: the unit under test (`useOrdersStore`). It exposes `ordersList`, `orders`, `documentsRevision`, `fetchOrders`, `fetchPaginationOrders`, `fetchOrder`, `updateOrder`, `correctBillingAddress` and `addOrder`.
- `src/modules/orders/tests/order-fixtures.ts`: provides `anOrderListItem` for list rows.
- `tests/support/unit/orval-fixture-schema.ts`: provides `contractRequest` and `contractResponse`. They validate fixtures and request bodies against the generated Orval schemas in `@api/schemas`.

## Notes
- `anOrder` comes from the cart module's fixtures (`@/modules/cart/tests/cart-fixtures.ts`), not from the orders fixtures file.
- `beforeEach` installs a fresh Pinia and calls `vi.clearAllMocks()`. Per-test overrides use `mockResolvedValueOnce(...)` with `as never` casts.
- Several tests use non-empty pages. The file's comments explain that an empty page cannot distinguish "read the items" from "read nothing".
- The comment on the `updateOrder` test notes that `email` is the only field `UpdateOrderByIdRequest` carries; `status` is not a field of it.
