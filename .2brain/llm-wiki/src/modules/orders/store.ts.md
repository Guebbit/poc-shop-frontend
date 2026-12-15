---
source: src/modules/orders/store.ts
source_sha256: 7802f4c713f742520eb3c12d7fe15eec007dc0574e7570cdfb86870537aa171d
context_sha256: c3c0331f035dffa4f119611df234de88558ab747afe38c3976cd3e011fbd23ba
generated_at: 2026-12-14T11:55:51.316605+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/store.ts

## Purpose
Defines `useOrdersStore`, the Pinia store for the orders module. It uses the toolkit's `useStructureCrudApi` for record caching, list and pagination state, and CRUD. It adds hand-written actions for endpoints that don't fit that record-shaped model: timeline, notes, credit notes, and others.

## Key elements
- **`useOrdersStore`**: the Pinia store, built with `defineStore('orders', ...)`. It wraps `useStructureCrudApi<Order | OrderListItem, string, OrdersFilters, CreateOrderRequest, UpdateOrderByIdRequest>`. It exposes the dictionary and list (`orders`, `ordersList`), `selectedOrderId` and `currentOrder`, `filters`, `loading`, paging refs, and the fetch, watch, update and delete helpers. Among them are `fetchOrders`, `fetchPaginationOrders`, `watchSearchOrders`, `fetchOneOrder`, `watchOneOrder`, `updateOrder`, `deleteOrder` and `fetchAny`.
- **`OrdersFilters`**: the search criteria type, which is `SearchOrdersRequest` without paging and a few fields. `id` is a single string and `sort` is a CSV string. The four date filters (`createdFrom`, `createdTo`, `paidFrom`, `paidTo`) are `YYYY-MM-DD` calendar days.
- **`criteriaOf(filters)`**: maps filters to the API query. It wraps `id` into an array, turns `sort` into tokens, and converts days to start-of-day or end-of-day instants. It is shared by the search and the CSV export, so a downloaded file matches the list on screen.
- **`ORDER_LIST_KEYS` / `withOmittedUnset`**: mark any `OrderListItem` field a list row omits as `undefined`, so a partial merge clears fields that were unset elsewhere.
- **`listStale`** (`createListStaleTracker`): records which cached orders a list row disagreed with since their last detail read. It is fed from the `list` and `search` callbacks.
- **`documentsRevision`**: a counter bumped when the server may have just issued documents. The comments say only a billing correction does this today. Pages showing documents or history use it to re-read.
- **`fetchTimeline(orderId, page)`**: reads one page of the timeline, newest first. Staff see every row. The buyer sees only buyer-visible rows.
- **`addNote` / `deleteNote`**: add a staff note, or withdraw its text. `addNote` sends an `Idempotency-Key` per order and text (`noteIdempotencyKeys`).
- **`listCreditNotes`**: returns the credit-note summaries of an order, oldest first. The result is `[]` if there are none.
- **`createOrderIdempotencyKeys`**: a keyed idempotency store for `createOrder`, one key per body.
- **`REISSUE_SETTLE_MS`** (2000): how long after a billing correction the documents are re-read.
- **`PDF_DOWNLOAD_TIMEOUT_MS`** (35,000): the per-call budget for PDF downloads.
- The CRUD config passes `resourceKey: 'orders'`, `queryClient`, and `dependsOn: () => [getCurrentLocale()]`.

Other actions are named in the module header, but their bodies are past the end of the visible content: `cancelOrder`, `fetchInvoice`, `fetchCreditNotes`, `fetchCreditNote`, `exportOrdersCsv` and `createOrder`. The imports also include the override-status and address-correction API calls.

## Relationships
- **API and types**: it imports the order endpoints (`listOrders`, `searchOrders`, `getOrderById`, `cancelOrderById`, `exportOrders`, and others) from `@api`, and entity types from `@types`.
- **Infrastructure**: it uses `sendKeyed` and `useIdempotencyKeys` (idempotency), `queryClient`, `getCurrentLocale` (i18n), `sortTokensOf`, `startOfDayInstant` and `endOfDayInstant`, and `createListStaleTracker` and `unsetOmitted`.
- **Toolkit**: it is built on `useStructureCrudApi` from `@guebbit/vue-toolkit`.
- **Components**: `OrderTimeline.vue`, `BillingAddressForm.vue` and `ShippingAddressForm.vue` are neighbors of the store.
- **Composables**: `use-order-documents.ts` and `use-address-correction-form.ts` are neighbors of the store.
- **Barrel**: `src/modules/orders/index.ts` is a neighbor, which suggests it exposes the store.
- **Tests**: the specs for cancel, override-status, timeline, billing address and the create, edit, view and list views are neighbors.
- **`scripts/lighthouse/summary.ts`** is also a graph neighbor. The visible content shows no direct interaction with it.

## Notes
- Checkout is deliberately not in this store. `useCartStore` owns it (`POST /cart/checkout`), and this store learns about the new order by fetching.
- `fetchTimeline`, `addNote`, `deleteNote` and `listCreditNotes` run outside `fetchAny`. They are background reads, so they don't flip the shared `loading` flag or disable the page's buttons.
- Cached orders embed locale-resolved product text, so the cache is scoped by the current locale. A locale switch reads a different scope, and the toolkit drops the old one.
- The idempotency keys are reused when a response is lost, so a retry doesn't duplicate the note or order. Any answer mints a fresh key, so repeating the same text or lines creates a new one.
- The PDF timeout is set above the backend's 30 s render budget (`RENDER_TIMEOUT_MS`), so the client doesn't give up first.
