---
source: src/modules/payments/components/RecordOfflinePaymentForm.vue
source_sha256: 9f32ece06ad96c00d1309cbc1e287997e5a19fc4d94c157a44a335b2416b80f7
context_sha256: 35e4e3d4f84a2f6475547cb2d03e886df840d97565d85ecfc270bb643ed1832e
generated_at: 2026-12-14T12:09:12.682580+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/RecordOfflinePaymentForm.vue

## Purpose
An operator-facing form for recording a payment that arrived outside the card flow, such as cash at the counter or a phone order paid by transfer. It makes one call, `useRecordOfflinePayment`, which settles the order as a card payment would. The component owns only the field state and error display. It emits an event once the payment is recorded.

## Key elements
- **Component name block**: a separate `<script lang="ts">` block sets `name: 'RecordOfflinePaymentForm'`. This gives devtools and `<KeepAlive>` a stable name, because `<script setup>` can't declare one.
- **Props**:
  - `orderId` is the order being paid.
  - `lateTransfer?` mirrors the payment's `actions.recordLateTransfer`. It only selects which success toast text is shown.
- **Emit `recorded`**: fired after a successful record. The parent should reload the order, because its status moved `pending → paid` on the server.
- **`methods`**: `Object.values(OutsideMoneyMethod)`, used for the method `v-select`. The first value is the default selection.
- **`schema`** (zod):
  - `method` is a required enum.
  - `reference` is an optional string capped at `offlineReferenceMax`.
  - `receivedAt` is an optional string, either empty or `YYYY-MM-DD`.
- **`useStructureFormValidation`**: provides `form`, `formErrors`, `showFormErrors`, `handleSubmit` and `applyServerErrors`. It receives `formElement`, revalidates when `locale` changes, and shows a `generic.fix-errors` toast when invalid.
- **`useBlockingError`**: provides `recordError`, `reportRecordError` and `clearRecordError`. They drive the inline error alert.
- **`submitForm`**:
  - It runs `handleSubmit`, then clears the previous blocking error.
  - It calls `recordOfflinePayment` with `reference || undefined`. It sends `receivedAt` as `new Date(\`${receivedAt}T00:00\`).toISOString()`, or `undefined` when empty.
  - On success it shows a toast (late-transfer variant if `lateTransfer`), clears `reference` and `receivedAt`, and emits `recorded`.
  - On failure it calls `applyServerErrors`. Errors that name a field land on that field. Unmapped errors go to `reportRecordError`.
- **Template**: a `novalidate` form with a method select, a reference text field, a date field and a submit button. It also has an `InlineErrorAlert`. Errors are bound through `fieldErrorProps` only when `showFormErrors` is true. Elements carry `data-test` attributes (`record-offline-payment-form`, `record-offline-method`, `-reference`, `-received-at`, `-submit`, `record-offline-payment-error`).

## Relationships
- `src/modules/payments/composables/use-record-offline-payment.ts` supplies `recordOfflinePayment`, the single write call. It is created with a computed of the `orderId` prop.
- `src/modules/payments/store.ts` (`usePaymentsStore`): its `loading` flag disables the submit button.
- `src/modules/payments/enums.ts` supplies `OutsideMoneyMethod`, which provides the method options and the zod enum.
- `src/modules/payments/schemas.ts` supplies `offlineReferenceMax`, the reference length limit.
- `src/modules/payments/tests/record-offline-payment-form.spec.ts` is the spec for this form.

## Notes
- The component does not check whether the order is payable. The caller should render it only while the order is payable. If the API refuses, for example with a 409 because a card charge is in flight, the server's message is shown in the inline alert. It is not shown as a toast.
- `card` is not an offline method here. The card path belongs to the customer's own checkout.
- A date-only input is converted to a local-midnight ISO timestamp, because the contract expects an ISO date-time. An empty date is omitted, so the API defaults it to now.
- After a successful submit only `reference` and `receivedAt` are reset. `method` keeps its value.
