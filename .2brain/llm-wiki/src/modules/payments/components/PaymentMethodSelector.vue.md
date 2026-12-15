---
source: src/modules/payments/components/PaymentMethodSelector.vue
generated_at: 2026-12-14T12:07:46.699642+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/PaymentMethodSelector.vue

## Purpose
A Vue single-file component that lets the user pick a payment method through a radio group. It reads the available methods from the payments store, fetches them once on mount if the list is empty, and renders nothing unless more than one method is offered, since a single option (`card`) is not a choice.

## Key elements
- **Named script block**: a plain `<script lang="ts">` that exports `name: 'PaymentMethodSelector'`. This gives the component a stable name for devtools and `<KeepAlive>`. `<script setup>` cannot declare a name itself.
- **`methodId`**: a `defineModel<PaymentMethodId | undefined>()` bound to the radio group (`v-model`). It is `undefined` while nothing is selected. The checkout defaults to `card` server-side when no method is sent.
- **`methods`**: taken from `usePaymentsStore()` through `storeToRefs`.
- **`onMounted`**: if `methods` is empty, calls `paymentsStore.fetchMethods()` and sends any failure to `onAmbientError`.
- **`onAmbientError`**: from `useAmbientError()`. It shows a toast on failure, because these background reads have no form to host an inline error.
- **`titleId`**: from `useId()`. The `<h3>` heading uses it, and the radio group references it with `aria-labelledby`.
- **Template**: a `v-radio-group` with one `v-radio` per method. Labels are translated with `t('payment-method-selector.method-<id>')`.
  - A secondary hold-hours line appears only when `method.holdHours` is defined.
  - Test hooks are `data-test="payment-method-selector"`, `payment-method-<id>` and `payment-method-hold-hours`.

## Relationships
- **`src/modules/payments/store.ts`**: imports `usePaymentsStore` (as `../store.ts`) and uses its `methods` state and `fetchMethods()` action.
- **`src/modules/payments/index.ts`**: the module entry point. This file does not import it.

## Notes
- `holdHours` is present on `bank_transfer` only. It is how long checkout reserves stock for that method. It is shown before the choice so it can inform it, and it is distinct from the post-checkout `payBy` deadline.
- The hold-hours text deliberately has no `opacity-*` class. Inside a radio label it failed axe's 4.5:1 colour-contrast check on the cart.
- Labels and the hold-hours text come from vue-i18n keys under `payment-method-selector.*`. A new method id needs a matching `method-<id>` key.
- The fetch runs only when the list is empty on mount. If the store later has exactly one method, the component renders nothing.
