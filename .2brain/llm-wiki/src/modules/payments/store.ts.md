---
source: src/modules/payments/store.ts
source_sha256: 9b49cd6f925a6bab7f25892c2f2de1059864b8c7559f1b41b98102dd14eab936
context_sha256: ab138baf63dd44450a53df3d2a8695925cd35ccaa7be3f4640bf28dde2b4fbb8
generated_at: 2026-12-19T11:36:38.171108+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/store.ts

## Purpose
Pinia store (`usePaymentsStore`) for the payments module. It mirrors the API's payment record for the current order in local state and wraps every call in the toolkit's `fetchAny` for loading state. It also keeps the PSP intent/confirm sequence and the rule that no payment yet is an empty list (not a 404) in one place.

## Key elements
- `usePaymentsStore`: the exported store, built on `useStructureRestApi({ resourceKey: 'payments', queryClient })`, which supplies `loading` and `fetchAny`.
- `payment`: ref holding the current order's `Payment`, or `undefined` when none exists (no intent yet, or a guest).
- `methods` / `fetchMethods()`: loads the deployment's payment methods via `listPaymentMethods`. The list is a quote, and checkout re-validates the choice server-side.
- `fetchPaymentForOrder(orderId)`: calls `listOrderPayments` and stores `items[0]`. An empty list means the order has no payment yet. A 404 now means the order itself isn't visible, which is a real failure.
- `readPayment(paymentId)`: reads one payment with `getPayment` and does not touch the shared `payment` ref. Meant for screens such as the needs-attention drawer.
- `payForOrder(orderId, paymentMethodRef, confirmOptions?)`: runs `createPayment` and then `confirmPayment`.
  - `paymentMethodRef` is the provider's opaque handle. The store never handles card numbers.
  - `confirmOptions` applies to the confirm step only. `PaymentPanel.vue` uses it to attach a `HumanCheck` token after an `ANTIBOT_VERIFICATION_FAILED` refusal.
  - The result can be `requires_action` or `processing`, and both resolve as successes. Only a decline rejects.
- `finishAtProvider(paymentId, orderId)`: calls `syncPayment` so the API re-reads the provider's record. It is used after a challenge, or to leave `processing`. It is idempotent at the API.
- `rereadAfterFault(orderId, error, ...staleCodes)`: internal helper. On a 5xx or a listed stale error code it re-reads the order's payment, then rethrows the original error.
- `readPaymentWithRefund(paymentId, refund, claim)`: internal helper that re-reads the payment after a refund write and returns `{ payment, refund }`.
- Refund writing: `refundPayment` is a standalone, admin-only refund that doesn't change the order's status. It re-reads the payment afterward. Its docs and the rest of the store's API fall outside the visible excerpt.
- The imports also include `settleRefundByHand`, `cancelRefund`, `syncRefunds`, `recordOrderPayment`, `searchPayments`, `listRefunds`, `listPaymentAttention`, `countPaymentAttention` and `reconcilePayment` from `@api`. They are presumably wrapped further down, but the excerpt doesn't show how.

## Relationships
- Imports the generated API client from `@api`, the types from `@types`, and `ERROR_CODES` from `@api/error-codes`.
- Also uses infrastructure helpers such as `queryClient`, `useResetOnViewerChange`, and `hasErrorCode` and `isAnswered` from `errors`.
- `PaymentPanel.vue` is the caller that uses `payForOrder`'s `confirmOptions`, as noted in the store's own docs.
- The neighbors are the payments components (`PaymentPanel`, `PaymentDrawer`, `PaymentsTable`, `RefundsTable`, `AttentionList`, `AwaitingTransfersTable`, `OrderDisputes`, `OrderReferenceSearch`, `PaymentMethodSelector`, `RecordOfflinePaymentForm`), the composables `use-order-refund.ts` and `use-record-offline-payment.ts`, `index.ts`, and two specs (`dispute-banner.spec.ts`, `order-reference-search.spec.ts`). They are linked to the store through the dependency graph. The visible excerpt only shows the `PaymentPanel.vue` link and the needs-attention drawer, which `readPayment` is written for.

## Notes
- **Request tickets:** actions take a claim with `tickets.take()` (from `createRequestTickets`) and write to `payment` only if `claim.isSameEra()`. A viewer change invalidates in-flight answers, so one person's response can't land in the next person's state.
- **Idempotency keys:** there are three keyed stores (via `useIdempotencyKeys`), one each for confirm (per order), refund (per payment) and offline payment (per order).
  - A key is resent unchanged after a lost connection. Any answer, whether success, decline or fault, mints a fresh one.
  - `POST /payments` deliberately takes no key. Asking again refreshes the same intent, and a stored replay would keep its `clientSecret`.
- **Re-read on fault:** after a server fault, or a stale-state code such as `PAYMENT_DECLINED` or `PAYMENT_NOT_CONFIRMABLE` in `finishAtProvider`, the payment is re-fetched. The write may have landed before the 500, and a spent key makes a retry a new attempt. Errors from the re-read are swallowed, and the original error is rethrown.
- **Order reload:** callers should reload the order only once the payment's status is `succeeded`, not simply because `payForOrder` resolved.
