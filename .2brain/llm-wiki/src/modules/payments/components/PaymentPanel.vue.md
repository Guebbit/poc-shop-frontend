---
source: src/modules/payments/components/PaymentPanel.vue
source_sha256: 5ccc51cdf29a922200f9cdd24e95576342bde8bbf5415341f89d855cde0b9466
context_sha256: 17a2e39dd6865ca11b9df600223511b5d68fa5e74801f95549cd331da020fe89
generated_at: 2026-12-14T12:08:10.011141+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/PaymentPanel.vue

## Purpose
The order page's payment panel. It shows a card form while the order is payable and the deployment offers `card`. Afterwards it shows what happened to the payment, and in between it shows the state a bank challenge leaves the customer in. It has no card field. A live provider's widget mounts where the test-card picker stands, so card numbers never reach the app. The panel delegates the intent, confirm and sync sequence to the payments store.

## Key elements
- **Two script blocks**: a plain `<script>` sets `name: 'PaymentPanel'` (for devtools and `<KeepAlive>`), and `<script setup>` holds the logic.
- **Props**: `orderId` (the order being paid), `orderPayable` (the order's own `actions.pay`) and `payBy` (the end of the stock hold, shown for any payable order).
- **Emit**: `paid` fires when the payment settles, so the parent can reload the order.
- **`payment`**: the store's shared `payment` ref, discarded unless its `orderId` matches the current prop. This stops a slow response for a previous order from rendering as this order's payment.
- **`cardOffered`**: true if `methods` includes `card`.
- **`HAS_TEST_CARDS` / `TestCardPicker`**: `HAS_TEST_CARDS` is true for a dev server or when `VITE_TEST_CARDS === 'true'`. `TestCardPicker` is an async component loaded only when `HAS_TEST_CARDS` is true, and is `undefined` otherwise. The dead branch keeps it out of production bundles.
- **`paymentMethodRef`**: the chosen provider method reference, written by whichever card widget is in use.
- **`payable`**: uses the payment's `actions.pay` once a payment exists, and falls back to `orderPayable` before that.
- **`inFlight`**: the status is `requires_action` or `processing` and there is no `nextAction`.
- **`refundPending` / `cardRefundPending` / `owedAnotherWay`**: flags for open refunds. `refundPending` is a `refund_pending` display status on a `manual` provider. `cardRefundPending` is the same status on any other provider. `owedAnotherWay` is true if any refund has `owedAnotherWay` set.
- **`submitPayment`**: calls `paymentsStore.payForOrder(orderId, paymentMethodRef, withAntibotToken(...))`. On success it clears `requiresHumanCheck` and calls `announceIfSettled`. If the error is an antibot failure, it sets `requiresHumanCheck` and reports the error.
- **`finishAtProvider`**: calls `paymentsStore.finishAtProvider(id, orderId)`, then `announceIfSettled`.
- **`announceIfSettled`**: if the status is `succeeded`, it shows a success toast and emits `paid`.
- **Human check**: `humanChecks` comes from `useSlot('human-check')`. `antibotToken` holds the solved token and `requiresHumanCheck` records that the human check is needed.
- **Error handling**: `useBlockingError()` supplies `paymentError`, `reportPaymentError` and `clearPaymentError` for the blocking inline error. `useAmbientError()` toasts failures of background reads.
- **Lifecycle**: `onMounted` fetches methods if none are loaded. An immediate `watch` on `orderId` calls `fetchPaymentForOrder`, which also covers navigation between orders without a remount.
- **Template** (visible part): a `v-card` (`data-test="payment-panel"`) with a title and a `payment-deadline` line. The deadline shows when `payable && payBy`, formatted with `formatDateTime`. The rest of the template is not shown here.

## Relationships
- **`src/modules/payments/store.ts`**: `usePaymentsStore` supplies `payment`, `loading` and `methods`, plus the actions `payForOrder`, `finishAtProvider`, `fetchPaymentForOrder` and `fetchMethods`.
- **`PaymentStatusChip.vue`**: imported and used in the template to show the payment status.
- **`TransferInstructionsPanel.vue`**: imported for the waiting bank-transfer state. It adds its own transfer-specific wording alongside the generic deadline line.
- **`TestCardPicker.vue`**: lazy-loaded through `defineAsyncComponent` only in dev and e2e builds.
- **`src/infrastructure/utils/logger.ts`**: listed as a graph neighbor, but the visible portion of the file does not use it.
- **`src/modules/payments/index.ts`**: listed as a graph neighbor. The visible code does not show how it is connected.
- **Tests**: `payment-panel.spec.ts` and `payment-panel-antibot.spec.ts` cover the panel and its antibot flow.

## Notes
- The panel instance is reused across orders. The `payment` guard and the `orderId` watch exist because of this.
- Once a payment record exists, its `actions.pay` decides whether the form shows. This flips the panel as soon as money lands, before the parent re-reads the order.
- The human check appears only after the server refuses a confirm with `ANTIBOT_VERIFICATION_FAILED`. The visitor solves it, then presses pay again with the same method. The token is attached only while `requiresHumanCheck` is true.
- The `human-check` widget is supplied through a slot, and its `solved` event fills `antibotToken`.
- Operator-confirmed (`manual`) refunds and card refunds are told apart. A card refund is retried by a sweep, and the operator does not confirm it.
