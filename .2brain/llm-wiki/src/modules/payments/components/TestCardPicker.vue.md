---
source: src/modules/payments/components/TestCardPicker.vue
source_sha256: b232f43d7c4bf29bd645defc2f1ab8563c8fcd16f445ac3042e82ee7e612ae28
context_sha256: 720bee0e050f668f9a49d6e55bd0136aa8c3c464b16a1f8ebb5ab2a1df72b442
generated_at: 2026-12-14T12:09:58.702094+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/TestCardPicker.vue

## Purpose
A dropdown that lets a developer or e2e test pick one of the fake payment provider's test cards. It is a development-only seam. `PaymentPanel` loads it through a dynamic import behind `import.meta.env.DEV || VITE_TEST_CARDS`. The production build folds that condition to `false`, so the chunk and its `pm_card_*` references are never emitted. A live provider would mount its own widget in this spot and return an opaque reference of its own.

## Key elements
- **Named component block** (plain `<script>`): sets `name: 'TestCardPicker'` for devtools and `<KeepAlive>`. `<script setup>` cannot declare a name itself.
- `TEST_CARDS`: the four references the fake provider recognises: `pm_card_visa`, `pm_card_declined`, `pm_card_authentication_required` and `pm_card_processing`. Each is labelled by the path it demonstrates.
- `DEFAULT_TEST_CARD`: `pm_card_visa`, the card that simply pays.
- `paymentMethodRef` (`defineModel<string>`, required): the chosen reference, bound with `v-model`. On mount, if the value is empty, the picker sets it to `DEFAULT_TEST_CARD`.
- `disabled` prop (optional boolean): locks the select while a payment call is in flight.
- `t` (local `useI18n`): translates labels from messages defined in this file, in `en` and `it`. They cover `label`, `hint` and one entry per card.
- **Template**: a `v-select` that maps `TEST_CARDS` to `{ value, title: t(value) }` items. It uses `persistent-hint`, `data-test="payment-method-select"` and the `mb-3` class.

## Relationships
- `PaymentPanel.vue`: the consumer. It dynamically imports this component behind the dev/`VITE_TEST_CARDS` flag, so the panel needs no `pm_card_*` literal. The picker fills in the default itself.
- `index.ts`: the payments module entry. This file does not use it directly. The module's own locale files are mentioned only as the place the labels are deliberately not stored.

## Notes
- The test-card labels live in the component's local i18n scope. They stay out of the module's shared locale files, which every production bundle ships.
- The model starts empty and the picker applies the default on mount. This keeps the `pm_card_*` literal out of the shipped panel.
- The `data-test="payment-method-select"` attribute is the hook for e2e tests.
