---
source: src/modules/orders/views/OrderEdit.vue
source_sha256: dbd7e3b26295a92a53331ee0baf1873105fb75310bbcad1ce9798900bae1a14b
context_sha256: 91dccdf29b0437aaaf8815ac750d27d23d717e020066cdd3379f0dd5adf75691
generated_at: 2026-12-14T12:04:49.672302+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/views/OrderEdit.vue

## Purpose
Order-edit page for operators. It loads one order by route `id` and shows the order. It offers an email-only edit form built on `useStructureFormValidation`. It also offers operator actions: cancel, refund, offline payment recording, address and billing correction, and status override. Each action is gated on the `actions` flags the server attaches to the loaded order. `status` is not a form field. It changes only through the cancel and override actions.

## Key elements
- **Named script block**: `export default { name: 'OrderEditPage' }` gives the SFC a stable name for devtools and `<KeepAlive>`. It sits beside `<script setup>`, which cannot declare a name.
- **`id` prop**: optional route order id.
- **`currentOrder` / `loading`**: read via `storeToRefs(useOrdersStore())`.
- **`detail`**: `currentOrder` narrowed with `isWholeOrder`. A list-seeded preview has no items, addresses or email, so detail-only parts wait for the full record.
- **Override door**:
  - `overrideTo`, `overrideReason`, `overrideTargets` and `overrideStatusOptions` back the status-correction form.
  - `canOverride` is true when `actions.overrideStatus` is non-empty.
  - `runOverride` calls `overrideStatus`, clears the form on success and toasts `order-edit-page.override-done`.
- **Capability flags**: `canCancel`, `canCorrectAddress`, `canCorrectBilling` and `canCancelAndRefund` (`canCancel && canRefund`). `canRecordOffline` is true when the order's `actions.recordPayment` or the payment's `canRecordLateTransfer` is set, and the session has `create:Payment`.
- **`useOrderRefund(computed(() => id))`**: supplies `canRefund`, `canRecordLateTransfer`, `settleable`, `refund`, `cancelNotice`, `settle`, `refreshPayment` and `refundLoading`. The payments module owns the money half.
- **`runCancel(withRefund)` / `cancelOnce`**: `runCancel` wraps `cancelOnce` in a `singleFlight` gate. The gate drops a second press because these requests carry no `Idempotency-Key`. `cancelOnce` calls `cancelOrder`, then `refreshPayment`, then toasts a cancel or cancel-and-refund message.
- **`onOfflinePaymentRecorded`**: forces `fetchOrder(id, { forced: true })`. `onAddressCorrected` and `onBillingCorrected` are aliases of it.
- **`useBlockingError` instances**: separate in-place error states for the override door, the offline-payment refresh and the three money-action buttons.
- **`refundAmountText`**: raw partial-refund text. Empty means everything still refundable.

## Relationships
- **`src/modules/orders/store.ts`**: `useOrdersStore` supplies `watchOrder`, `fetchOrder`, `updateOrder`, `cancelOrder`, `overrideStatus` and `currentOrder`/`loading`. The store's `updateTarget` write refreshes the cached record and query cache after an override or cancel.
- **`src/modules/orders/schemas.ts`**: imports `ordersSchema`, used for form validation.
- **`src/modules/orders/composables/use-order-hero.ts`**: imports `useOrderHero`, which supports the hero/header section.
- **`src/modules/orders/domain/whole-order.ts`**: `isWholeOrder` backs the `detail` computed.
- **`src/modules/orders/components/ShippingAddressForm.vue` and `src/modules/orders/components/BillingAddressForm.vue`**: rendered when `canCorrectAddress` / `canCorrectBilling` allow. The page reloads the order after they report a correction.
- **`@/modules/payments`**: supplies `useOrderRefund`, `OrderDisputes`, `PaidOutsideFields` and `RecordOfflinePaymentForm`.
- **`src/modules/orders/tests/order-edit-view.spec.ts`**: the view's test spec.
- **`src/infrastructure/utils/logger.ts` and `src/modules/account/views/TwoFactorChallenge.vue`**: listed as graph neighbors. No direct use is visible in the shown portion of the file.

## Notes
- Visibility of every action follows the server-provided `actions` flags on the order, or the payment state from `useOrderRefund`. The page does not recompute these rules locally.
- The override form blocks in place with `useBlockingError` rather than going through the toast queue.
- A forced re-fetch is needed after offline payment, address and billing corrections. The cached record from `watchOrder` still holds the old state.
- After a cancel, the payment is a sibling record that the order's cache entry does not cover, so it is re-read with `refreshPayment`. Otherwise "Refund only" stays enabled on an already-settled payment.
