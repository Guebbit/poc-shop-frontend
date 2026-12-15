---
source: src/modules/payments/composables/use-record-offline-payment.ts
source_sha256: 613ab141073f2feff765cf097266a7892e9238ec7e024fd4c02abab284839332
context_sha256: abb5e3a22f7a3fc69dc22a0797d420bffaad15c8da5a0c12347cd87ae646b540
generated_at: 2026-12-14T12:10:54.496363+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/composables/use-record-offline-payment.ts

## Purpose
A thin composable that gives the operator a "record a payment by hand" action for a single order. It calls the payments store's offline-recording action and mirrors the result into the store. It doesn't decide whether recording is allowed. That check belongs to the API.

## Key elements
- **`useRecordOfflinePayment(orderId: Ref<string | undefined>)`**: the only export. `orderId` is reactive, so a route change re-reads it. It returns an object with one method.
- **`recordOfflinePayment(body: RecordOfflinePaymentRequest)`**: records money that arrived outside the provider and settles it. Server-side, the order moves `pending → paid`. `body` carries the method, an optional reference, and when the money arrived.
  - If `orderId.value` is set, it calls `paymentsStore.recordOfflinePayment(orderId.value, body)` and discards the result (`.then(() => undefined)`). The returned promise resolves once the refreshed payment has replaced the cached one.
  - If `orderId.value` is undefined, it returns `Promise.resolve()` and does nothing.

## Relationships
- **`src/modules/payments/store.ts`**: uses `usePaymentsStore()` and its `recordOfflinePayment(orderId, body)` action. This is the only write the composable performs.
- **`src/modules/payments/components/RecordOfflinePaymentForm.vue`**: the form component that would consume this composable. The neighbor graph links them, but the file itself doesn't show how.
- **`src/modules/payments/index.ts`**: related through the module's public surface. The doc comment says the composable is "published where the store is not", so the module exposes the composable and not the store.
- **`src/modules/payments/tests/use-record-offline-payment.spec.ts`**: the spec for this composable.
- **`useOrderRefund`**: a sibling composable named in the doc comment. This one mirrors a refund into the store in the same way.

## Notes
- Errors aren't handled here. A 409 from the API, for example when a card charge is in flight, propagates to the caller, who is expected to show it as a toast.
- A missing `orderId` is a silent no-op that resolves with `undefined`. It doesn't reject.
- The resolved value is always `undefined`. Callers can't read the updated payment from the return value and have to read it from the store.
