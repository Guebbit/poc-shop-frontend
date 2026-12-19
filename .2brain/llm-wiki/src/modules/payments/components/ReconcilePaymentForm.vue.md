---
source: src/modules/payments/components/ReconcilePaymentForm.vue
generated_at: 2026-12-19T11:35:15.750341+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/ReconcilePaymentForm.vue

## Purpose
A small form where a staff member enters the reason for marking an over-refunded payment as reconciled. The reason is required. The form validates it and emits it upward. It doesn't send the request or handle request failures. The host list does both.

## Key elements
- **Named component block**: a plain `<script>` block exports `name: 'ReconcilePaymentForm'`. This gives the SFC a stable name for devtools and `<KeepAlive>`, since `<script setup>` can't declare one.
- **Prop `busy: boolean`**: set by the host while its request is in flight. It disables both buttons to block a second submit.
- **Emits**:
  - `submit(reason: string)`: a valid reason was submitted.
  - `dismiss()`: the staff member closed the form without marking the payment.
- **`schema`**: `z.object({ reason: reconcileReasonSchema })`. The form's only field is `reason`.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`): supplies `form`, `formErrors`, `showFormErrors` and `handleSubmit`. It is configured with:
  - the `formElement` ref
  - `revalidateOn: locale`, so messages re-validate when the locale changes
  - an `onInvalid` callback that shows a `generic.fix-errors` toast through `useNotificationsStore().addMessage`
- **`submitForm`**: calls `handleSubmit` and emits `submit` with the validated `reason`.
- **Template**: a `novalidate` `<form>` with a `v-text-field` for the reason and two buttons, submit and dismiss. The field has a persistent hint and `maxlength` set to `reconcileReasonMax`. Errors are shown through `fieldErrorProps` only when `showFormErrors` is true. The `data-test` hooks are `reconcile-form`, `reconcile-reason`, `reconcile-submit` and `reconcile-dismiss`.

## Relationships
- **`src/modules/payments/schemas.ts`**: imported as `../schemas.ts`. It supplies `reconcileReasonSchema`, which defines the validation rules, and `reconcileReasonMax`, which sets the input's `maxlength`.
- **`AttentionList.vue`**: a sibling component in the payments module. The file's own docs say "the list that hosts it" owns the request and its failure, so that list is the likely host. The import graph doesn't show this directly.
- **`index.ts`** (payments module): linked in the dependency graph. The file doesn't import it or show how the two interact.
- **`TwoFactorChallenge.vue`** (account module): linked in the dependency graph. The file doesn't import it or show how the two interact.

## Notes
- The form only validates and emits. The caller must handle the API call, `busy` state and any failure.
- The docs say the emitted reason is trimmed. The trimming isn't visible in this file, so it presumably comes from `reconcileReasonSchema`.
- Text comes from the `reconcile-payment-form.*` i18n keys, plus `generic.fix-errors` for the invalid-submit toast.
