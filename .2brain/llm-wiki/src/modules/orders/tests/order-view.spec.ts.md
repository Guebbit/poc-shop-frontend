---
source: src/modules/orders/tests/order-view.spec.ts
source_sha256: 3ed888fd3bb07ef9aa0517ee6c90cc83fbbd0312acb6893226c740b8e460a80f
context_sha256: 4bdbca71c62af58c0822989ca7fa47455a9f093f489fce4bcfe63b1975afbc37
generated_at: 2026-12-14T11:59:59.120221+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/order-view.spec.ts

## Purpose
Vitest spec that mounts the real order detail page (`OrderTarget.vue`) against a real memory-history router, Vuetify and i18n. It covers the page's invoice buttons, credit-note list and download, and order number. Its header says it is scoped to line pictures coming live from `item.current` rather than a frozen `item.product.imageUrl`, with no picture for a product that has none. The visible part of the file doesn't show those picture cases. `watchOrder` is stubbed, so the store's own fetch never runs, and the order is seeded straight into the store.

## Key elements
- **`vi.mock('@api')`**: spreads the real module and wraps `reorder` in `vi.fn(actual.reorder)`, so it calls through unless a test overrides it. `listOrderCreditNotes` defaults to `{ items: [] }`. `getOrderCreditNote` resolves a `File` named `credit-note-CN-2026-0002.pdf`.
- **`vi.mock('@guebbit/js-toolkit')`**: replaces `downloadBlob` with `vi.fn()` and keeps the rest of the module.
- **`router`**: a memory-history router with a `/:locale` route whose children come from `collectModuleRoutes(enabledModules)`.
- **`mountOrder(order)`**: spies `store.watchOrder` to return `noopWatchHandle()`, then calls `addOrder(order)` and sets `selectedOrderId`. It mounts `Order` with the router, Vuetify and i18n, and stubs `PaymentPanel`, `ShipmentPanel`, `WithdrawalPanel` and `OrderTimeline`.
- **`lineWith(current?)`**: builds one order line, adding `current` only when given.
- **`BASE_ORDER`**: an order with no lines. Its `actions` flags are all false and `overrideStatus` is empty.
- **`invoicedOrder()`**: `BASE_ORDER` with one line and `actions.invoice: true`.
- **`signInAsShopper()`**: calls `signInForTest()`, then sets a `customer` viewer on the session store.
- **`beforeEach`**: sets a fresh Pinia, signs in, loads the `en` locale, and pushes `/en/orders/o1`.
- **`describe('the invoice buttons')`**: the download and view buttons are absent by default. Both are enabled, with "Download invoice" and "View invoice" labels, when `actions.invoice` is true.
- **`describe('the credit notes')`**:
  - No credit-note request is made for an order with no invoice.
  - An invoiced order that was never refunded shows no credit-note row.
  - One row appears per note, and only the clicked note is downloaded. `getOrderCreditNote` is called with `('o1', 'cn2', { timeout: 35_000 })`, and `downloadBlob` receives the `File` and its filename.
  - Bumping `documentsRevision` makes the list reload.
  - A `correction` note displays "invoice corrected".
  - A rejected download shows `order-credit-note-error` and does not call `downloadBlob`.
- **`describe('the order number')`**: checks that `order-number` shows the order's own number (`2026-000041` in the visible case).

## Relationships
- `src/modules/orders/views/OrderTarget.vue`: the component under test, mounted as `Order`.
- `src/modules/orders/store.ts`: `useOrdersStore` supplies `addOrder`, `selectedOrderId`, `watchOrder` and `documentsRevision`.
- `src/modules/orders/tests/order-fixtures.ts`: `anOrderListItem` is imported, but no use of it appears in the visible part.
- `tests/support/stub.ts`: `asStub` is imported, but no use of it appears in the visible part.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` runs at module load, before the router is built.
- `tests/support/unit/fake-session.ts`: `signInForTest` backs the shopper sign-in.
- `tests/support/unit/watch-handle.ts`: `noopWatchHandle` is the stubbed return value of `watchOrder`.
- `tests/support/unit/mounted-vm.ts`: `nextRenderTick` is imported, but no use of it appears in the visible part.

## Notes
- Only `reorder` is wrapped around the real implementation. Per the file's comment, the in-flight-guard test needs a genuinely pending API call because the cart store's `loading` is TanStack-tracked.
- `PaymentPanel` and `ShipmentPanel` fetch their own data once an order id is available, and there is no mocked transport here. That is why the panels are stubbed.
- Selectors use `data-test` attributes, for example `order-credit-note-row` and `order-download-credit-note`.
- `ComponentPublicInstance` and `ScopedSlots`-style helpers are not needed here. Several imports (`apiReorder`, `asStub`, `anOrderListItem`, `nextRenderTick`) are unused in the visible portion, probably because they serve later tests.
