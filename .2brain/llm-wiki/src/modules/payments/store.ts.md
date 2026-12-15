---
source: src/modules/payments/store.ts
generated_at: 2026-12-14T12:12:49.168461+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/store.ts

## Purpose
Pinia store (`usePaymentsStore`) for the payments module. It mirrors the API's payment record for the current order and wraps API calls in the toolkit's `fetchAny` for loading state. It keeps the PSP sequence (create intent, confirm with a provider method reference, finish any bank challenge) in one place. It also keeps the rule that an order with no payment yet is an empty answer, not an error.

## Key elements
- **`usePaymentsStore`**: the exported store, built on `useStructureRestApi` (resource key `payments`, shared `queryClient`), which supplies `loading` and `fetchAny`.
- **`payment`**: ref holding the current order's `Payment`, or `undefined` when none exists (no intent yet, or a guest).
- **`methods`** and **`fetchMethods()`**: load the deployment's payment methods (`card` always, `bank_transfer` if configured). The list is a quote only, because checkout re-validates the choice server-side.
- **`fetchPaymentForOrder(orderId)`**: calls `listOrderPayments` and stores the first item. An empty list means no payment yet. A 404 now means the order itself isn't visible, which is a real failure.
- **`readPayment(paymentId)`**: reads one payment by id (`GET /payments/{id}`) without touching the shared `payment` ref. It is meant for screens such as the attention-list drawer.
- **`payForOrder(orderId, paymentMethodRef, confirmOptions?)`**: calls `createPayment`, then `confirmPayment` with an idempotency key. The result may be `requires_action` or `processing`, and only a decline rejects. `confirmOptions` is forwarded to the confirm step only, for example a solved `HumanCheck` token after `ANTIBOT_VERIFICATION_FAILED`. The store only handles the opaque method handle and never a card number.
- **`finishAtProvider(paymentId, orderId)`**: calls `syncPayment` so the API re-reads the provider's record. It follows a `requires_action` challenge or lets a `processing` payment settle without waiting for the webhook. It is idempotent at the API.
- **`rereadAfterFault(orderId, error, ...staleCodes)`**: on a 5xx or one of the given error codes, re-reads the order's payment and then rethrows the original error.
- **`readPaymentWithRefund(...)`**: internal helper that re-reads a payment and pairs it with the refund just written. It exists to keep `refundPayment` within the nesting cap.
- **Refund and offline-payment actions**: the imports (`createRefund`, `settleRefundByHand`, `cancelRefund`, `syncRefunds`, `recordOrderPayment`, `searchPayments`, `listRefunds`, `listPaymentAttention`) and the `refundPayment` docs show the store also covers these. The visible part of the file ends partway through `refundPayment`.

## Relationships
- **Components** (`PaymentPanel.vue`, `PaymentDrawer.vue`, `PaymentsTable.vue`, `RefundsTable.vue`, `AttentionList.vue`, `AwaitingTransfersTable.vue`, `OrderDisputes.vue`, `OrderReferenceSearch.vue`, `PaymentMethodSelector.vue`, `RecordOfflinePaymentForm.vue`) are in this store's dependency neighborhood. The visible code names two of them: `PaymentPanel.vue` passes a solved `HumanCheck` token through `payForOrder`'s `confirmOptions`, and the attention list opens the drawer via `readPayment`.
- **Composables** `use-order-refund.ts` and `use-record-offline-payment.ts` are neighbors in the module. They likely cover the refund and offline-payment flows.
- **`index.ts`** is the module entry.
- **Tests** `dispute-banner.spec.ts` and `order-reference-search.spec.ts` sit in the module's tests folder.

## Notes
- **Idempotency keys**: there are three `useIdempotencyKeys()` keepers (from `@/infrastructure/http/idempotency.ts`), one each for confirm, refund and offline payment, keyed per order or per payment.
  - Only `POST /payments/{id}/confirm` sends the header here. `POST /payments` takes none, since asking again refreshes the same intent.
  - A retry after a lost connection reuses the key. Any answer, whether success, decline or fault, mints a fresh one.
- **Request tickets**: `createRequestTickets()` (from `@/infrastructure/utils/request-ticket.ts`) makes in-flight answers era-aware. Each action takes a `claim` and writes `payment.value` only if `claim.isSameEra()`. This stops an answer for a previous viewer from landing in the next viewer's state.
- **Reset on viewer change**: `useResetOnViewerChange` is imported, but its usage is not visible in the shown portion.
- **When to reload the order**: the order should be reloaded only once the payment says `succeeded`.
- **Re-read on failure**: after a 5xx, `payForOrder` and `finishAtProvider` re-read the payment, because the write may have landed. `finishAtProvider` also re-reads on `PAYMENT_DECLINED` and `PAYMENT_NOT_CONFIRMABLE`.
- **Standalone refund** (documented on `refundPayment`):
  - It is admin-only at the API, and a caller without the role gets the 403, which is rethrown.
  - It doesn't change the order's status.
  - The API answers 201 with the written refund, which may be `succeeded`, `pending` or `failed`. A refusal is an answer, not an error.
  - The payment is then re-read, which updates the running totals and the available `actions`.
