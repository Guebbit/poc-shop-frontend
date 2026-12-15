---
source: src/modules/orders/views/OrderTarget.vue
source_sha256: 6a1a94f548fd258aae0ddd6a74ea9508cc5495d961361d753c41c1756987dcab
context_sha256: 72d4cb423783586ba7de62292ce045f404c2210318f30817bedfebe58fef88ef
generated_at: 2026-12-14T12:05:16.500748+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/views/OrderTarget.vue

## Purpose
Order detail page (`OrderTargetPage`) shared by the customer and the operator. It loads one order by the route `id`, shows its status, addresses, invoice and credit notes, and a timeline. It offers cancel, reorder, invoice download/view and an audit-history link. Payment, shipment and withdrawal panels are mounted as self-contained components that handle their own work.

## Key elements
- **Two script blocks**: a plain `<script>` that only sets the component `name` to `OrderTargetPage` (for devtools and `<KeepAlive>`), and a `<script setup lang="ts">` with the logic.
- **`id` prop**: optional route order id.
- **`currentOrder`, `loading`, `documentsRevision`**: refs taken from the orders store through `storeToRefs`.
- **`detail`**: `currentOrder` narrowed with `isWholeOrder`. List-seeded rows are previews without items, addresses or email, so detail-only parts wait for the full record.
- **`orderCurrency`**: the order's own frozen currency. It falls back to `shopCurrency` only while no order is loaded.
- **`cancelable`**: reads `currentOrder.actions.cancel === true`. The server decides whether a cancel is allowed, and the page does not re-derive that rule.
- **`handleCancel`**: wrapped in `singleFlight`. It asks for confirmation through the dialog store, calls `cancelOrder`, and shows a success toast. A failure goes to `cancelError` (via `useBlockingError`) and blocks the button in place.
- **`handleReorder`**: calls the cart store's `reorder(order.id)`. It uses `reorderOutcome` to work out which lines were left out (`gone`) or held back at the cap (`capped`). It shows a success toast or warning toasts, then pushes the `Cart` route. A failure goes to `reorderError`.
- **`reorderLoading`**: the cart store's loading flag. The reorder button disables on this flag and not on the orders `loading`.
- **`reloadAfterReport` and `reportCount`**: reload the order with `fetchOrder(orderId, { forced: true })` after a panel reports a change, and increment a counter.
- **`timelineRefreshKey`**: joins the order's status fields, `updatedAt`, `reportCount` and `documentsRevision`. Any change to these makes the timeline read again.
- **`auditLogTo`**: a `linkIfRouted` link to the `AuditLog` route, filtered by the order id. It is `undefined` when the build has no `admin` module. The button is also gated by `session.can('read', 'AuditLog')`.
- **`heroTitle`, `heroDescription`, `orderStatus`**: come from `useOrderHero`.
- **`shippingAddressText`, `billingAddressText`**: one-line frozen addresses from `formatAddressLine`.
- **`creditNoteLabelKey`**: picks the locale key for a credit-note row. A `correction` reason gets its own label because it reverses no refund.
- **Invoice and credit-note state**: `invoiceAvailable`, `downloadInvoice`, `viewInvoice`, `creditNotes`, `downloadCreditNote` and their loading and error refs, all from `useOrderDocuments`.
- **`onMissingRecord`**: from `useMissingRecord`. It sends a 404 or 403 on the routed record to the Error page.
- **Template building blocks**: imported layout and UI components (`ItemDetailLayout`, `ItemDetailHero`, `CardDetail`, `RecordAsideCard`, `CardMaterialStat`, `InlineErrorAlert`, `TourButton`) and formatters.

## Relationships
- `src/modules/orders/store.ts`: `useOrdersStore` supplies `watchOrder`, `fetchOrder`, `cancelOrder`, `currentOrder`, `loading` and `documentsRevision`.
- `src/modules/orders/domain/index.ts` and `src/modules/orders/domain/whole-order.ts`: provide `isWholeOrder` and `reorderOutcome`.
- `src/modules/orders/components/OrderTimeline.vue`: imported to show the order history. The page passes it the refresh key.
- `src/modules/orders/composables/use-order-hero.ts`: provides the hero title, description and status text.
- `src/modules/orders/composables/use-order-documents.ts`: provides invoice and credit-note actions and state.
- `src/infrastructure/utils/logger.ts` is a graph neighbor. The visible part of the file does not show how it is used.
- `src/modules/orders/tests/order-view.spec.ts`: a related spec for the order view.
- Outside the orders module, it uses the cart store (`reorder`), the session store, the `@/modules/payments` `PaymentPanel`, the `@/modules/returns` `WithdrawalPanel`, the `@/modules/delivery` `ShipmentPanel`, the dialog store and the `@guebbit/vue-toolkit` notifications.

## Notes
- The cancel and reorder buttons each have their own blocked-error state instead of using the toast queue.
- `reloadAfterReport` increments `reportCount` because panel reports from `delivery` and `payments` no longer move `updatedAt`. Without the counter, a second partial shipment would leave the timeline key unchanged.
- The `watchOrder` call is cache-first. A comment says the list stores its rows with `partial: true`, and the comment gives the cache rules. This page forces a detail re-fetch when the cached record lacks `actions`.
- The `admin` module is not declared in the module's `dependsOn`, so the audit-log link is guarded instead of assumed.
