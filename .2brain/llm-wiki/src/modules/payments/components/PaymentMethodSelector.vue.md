---
source: src/modules/payments/components/PaymentMethodSelector.vue
source_sha256: 61857a0d41f543b7ff2817d00bc3668587ce5bd9ea9cadfe3476c8ccba018b72
context_sha256: 06827389cef8b78a954b3475785586ac35f9a9e9be9c0ac9ad88a6f7cb1a1888
generated_at: 2026-12-19T11:35:02.906158+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/PaymentMethodSelector.vue

## Purpose
A Vue single-file component that lets the user choose a payment method with a radio group. It reads the available methods from the payments store, fetches them once on mount if the list is empty, and binds the selection to a `v-model`. It renders nothing unless more than one method is offered.

## Key elements
- **Named script block** (`export default { name: 'PaymentMethodSelector' }`): gives the component a stable `name` for devtools and `<KeepAlive>`. `<script setup>` can't declare a name itself.
- **`methodId`** (`defineModel<PaymentMethodId | undefined>()`): the selected method id. It is `undefined` while nothing is selected. A comment says checkout then defaults to `card` server-side.
- **`methods`**: obtained with `storeToRefs(usePaymentsStore())`. The template iterates over it.
- **`onMounted` hook**: calls `paymentsStore.fetchMethods()` if `methods` is empty. Failures go to `onAmbientError`, which comes from `useAmbientError()` and shows a toast.
- **`titleId`** (`useId()`): the `<h3>` heading's id. The radio group references it through `aria-labelledby`, so the heading names the group.
- **Template**:
  - The root `<div data-test="payment-method-selector">` only renders when `methods.length > 1`.
  - Each method is a `v-radio` with `data-test="payment-method-<id>"`.
  - Labels come from the i18n keys `payment-method-selector.method-<id>`, with `payment-method-selector.title` for the heading.
  - A method with `holdHours` defined also shows `payment-method-selector.hold-hours` (`data-test="payment-method-hold-hours"`).

## Relationships
- **`src/modules/payments/store.ts`**: imports `usePaymentsStore` and uses its `methods` state and `fetchMethods()` action.
- **`src/modules/payments/index.ts`**: the module entry point. Nothing in this file's content shows how it interacts with the component.
- Also uses `vue-i18n` (`useI18n`), `pinia` (`storeToRefs`), the `PaymentMethodId` type from `@types`, and Vuetify's `v-radio-group` and `v-radio`.

## Notes
- If the list has one entry (such as only `card`) or is empty, the component renders nothing, because a single option isn't a choice.
- `holdHours` is present only on `bank_transfer`. It is the time checkout reserves stock, shown before the choice is made. It is separate from the post-checkout `payBy` deadline.
- Don't add `opacity-*` classes to the hold-hours label. Inside a radio label this failed axe's 4.5:1 colour-contrast check on the cart.
- Fetch errors are toasted via `useAmbientError()` rather than shown inline, since these background reads have no form to host an inline error.
