---
source: src/modules/orders/components/BillingAddressForm.vue
source_sha256: eaaed1e18fbf33d0550db7dc891513cbdeb35db7495f3676fb17be859d37f5d2
context_sha256: 2f8a2433e1853f5dd338b3b5ace50f901257c6e96ca52d2d8d362abbb56cdfbb
generated_at: 2026-12-14T11:50:24.826683+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/components/BillingAddressForm.vue

## Purpose
A form that lets staff correct the billing address (name, street, city, zip, country, phone, VAT number) an order is invoiced to. The server cancels and reissues any invoice already issued, so submitting this form is the whole correction. There is no second step. The form doesn't decide when it is available. The owning page renders it only while the order's `actions.correctBilling` is open. If the server still refuses (for example, retention erased the order), the error is shown in place.

## Key elements
- **Named script block**: a plain `<script>` exports `name: 'BillingAddressForm'`, which gives the component a stable name for devtools and `<KeepAlive>`. `<script setup>` can't declare one.
- **Props**: `orderId: string` and optional `address?: OrderBillingAddress`, the order's current billing address.
- **Emit `corrected`**: fired after the address is replaced, so the parent can re-read the order and its history.
- **`useAddressCorrectionForm(...)`**: supplies `formElement`, `form`, `formErrors`, `showFormErrors`, `countryOptions`, `loading`, `addressError` and `submit`. The component passes it:
  - `initial`: seeded once from `props.address`, with each field defaulting to `''`. The `vue/no-setup-props-reactivity-loss` lint rule is disabled on purpose, since the form owns its state afterwards.
  - `schema`: `billingAddressCorrectionSchema`.
  - `save`: calls `ordersStore.correctBillingAddress(orderId, payload)`.
  - `successKey`: `'billing-address-form.success'`.
  - `onCorrected`: emits `corrected`.
- **Template**: a `novalidate` `<form>` that calls `submit` on `@submit.prevent`. It has Vuetify fields for full name, street, city, zip, country (`v-select` over `countryOptions`), phone and VAT number. Labels come from `billing-address-form.*` i18n keys. Each field binds `fieldErrorProps(...)`, which shows errors only when `showFormErrors` is true. The submit button is disabled while `loading`. An `InlineErrorAlert` shows `addressError`.
- **`data-test` hooks**: `billing-address-form`, `billing-address-<field>` (`full-name`, `street`, `city`, `zip`, `country`, `phone`, `vat-number`), `billing-address-submit` and `billing-address-error`.

## Relationships
- `src/modules/orders/composables/use-address-correction-form.ts`: holds the form state, validation, country options and submit logic. This component supplies the initial values, schema and save callback.
- `src/modules/orders/schemas.ts`: provides `billingAddressCorrectionSchema`, which validates the form.
- `src/modules/orders/store.ts`: provides `useOrdersStore()`. Its `correctBillingAddress` performs the write.
- `src/modules/orders/views/OrderEdit.vue`: the likely owning page. It decides when to render the form and reacts to `corrected`.
- `src/modules/orders/index.ts`: part of the same module. This file shows no direct interaction with it.
- `src/modules/orders/tests/billing-address-form.spec.ts`: the spec for this component.

## Notes
- **Payload shaping in `save`**: `phone` and `vatNumber` are sent only when non-empty. `vatNumber` is upper-cased first, because the contract's pattern requires it.
- **Initial values are read once**: later changes to the `address` prop don't update the form.
- **Layout**: the fields sit in a flex-wrap row, with `min-w-*` / `max-w-*` / `grow` classes sizing each field.
- **Duplicate tag**: the `@module` tag appears twice in the doc comment.
