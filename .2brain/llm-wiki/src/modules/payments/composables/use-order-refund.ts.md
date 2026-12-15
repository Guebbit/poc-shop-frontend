---
source: src/modules/payments/composables/use-order-refund.ts
source_sha256: 409211f4dffb9275da404d2a1fa8c8edcfb2428a4c8c707556ea9836a09a688c
context_sha256: 5dd58053347808f19f8e86f8a8dc3966ea94221c09c83bd2ff887902b517b9cc
generated_at: 2026-12-14T12:10:28.274900+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/composables/use-order-refund.ts

## Purpose
A Vue composable that exposes the operator's money controls for a single order: refunding it, confirming hand-paid refunds, and recording a late transfer on a canceled order. It exists as a deliberately narrow exception to the payments barrel keeping `usePaymentsStore` private, so callers get the answers and one action without being able to build their own payment flow.

## Key elements
- `useOrderRefund(orderId: Ref<string | undefined>)`: the sole export. It fetches the order's payment immediately and again whenever `orderId` changes. Fetch failures go to `useAmbientError` and show as a toast. The refund controls stay hidden in that case.
- `canRefund`: computed, true when `payment.actions.refund === true`. This is the server's answer, not something derived from a status.
- `canRecordLateTransfer`: computed, true when `payment.actions.recordLateTransfer === true`. It applies to a canceled order whose own `recordPayment` action is false.
- `settleable`: computed list of the payment's `refunds` whose ids appear in `actions.settleRefundByHand`.
- `refundLoading`: the payments store's `loading` flag, taken from `storeToRefs`.
- `refund(amount?, paidOutside?)`: calls `paymentsStore.refundPayment`. A given `amount` is padded to the payment amount's decimal scale (`"12.5"` becomes `"12.50"`). It resolves to a `{ text, type }` notice built by `refundNotice`, or to `undefined` if there is no payment or the store returns nothing.
- `cancelNotice(doneKey)`: returns a message for a canceled order's refund, read from the cached payment. It uses `doneKey` if `displayStatus` is `'refunded'`. Otherwise it uses `refund-notice.recorded` if any refunds are settleable by hand, and `refund-notice.cancel-under-way` if not.
- `settle(refundId)`: calls `paymentsStore.settleRefundByHand` for the cached payment and resolves to nothing.
- `refreshPayment()`: re-fetches the payment for the current order id, forced past the cache. A caller uses it after canceling the order.

## Relationships
- `src/modules/payments/store.ts` (`usePaymentsStore`): the source of `payment`, `loading`, `fetchPaymentForOrder`, `refundPayment` and `settleRefundByHand`.
- `src/modules/payments/refund-notice.ts` (`refundNotice`): builds the toast text and type returned by `refund()`. It receives the new refund and the updated `settleRefundByHand` list.
- `src/modules/payments/index.ts`: the barrel the doc comment refers to. It keeps the store private, and this composable is the narrow exception it publishes.
- `src/modules/payments/tests/use-order-refund.spec.ts`: the spec for this composable.

## Notes
- Whether a refund is possible is decided only by the server's `actions.*` fields. Do not re-derive it from a status in the client.
- `refundLoading` comes from the payments store, not the orders store. A refund button gated only on the orders store's `loading` will not block a double click while `refund()` is in flight.
- `refund`, `settle` and `refreshPayment` quietly resolve with nothing when there is no payment or order id.
- The store replacing the cached payment is what withdraws `canRefund` and shrinks `settleable`.
