---
source: src/modules/orders/components/ShippingAddressForm.vue
source_sha256: 734782a693f57dca648a2d9649feb7cd2e0e50c4d3a9f1b52c2135fd3b13638b
context_sha256: f0fbec62fc2ad875e25894d626e2e38f3a08a02653256f6071d7c1f598b4b99a
generated_at: 2026-12-14T11:51:31.766518+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/components/ShippingAddressForm.vue

## Purpose
A form that lets staff correct the shipping address of an unshipped order (the form a held `incorrect_address` group needs). The owning page decides when to render it, based on the order's `actions.correctAddress`. If the backend refuses the change anyway, for example because the order shipped in the meantime, the form shows the error in place.

## Key elements
- **Named script block**: a plain `<script>` that sets `name: 'ShippingAddressForm'`. This gives the component a stable name for devtools and `<KeepAlive>`.
- **Props**: `orderId: string` and an optional `address?: OrderAddress`, the order's current address.
- **Emit `corrected`**: fires after the address has been replaced, so the parent can re-read the order and its history.
- **`useAddressCorrectionForm(...)`**: supplies `formElement`, `form`, `formErrors`, `showFormErrors`, `countryOptions`, `loading`, `addressError` and `submit`. It is configured with:
  - `initial`: the six fields (`fullName`, `street`, `city`, `zip`, `country`, `phone`) copied from `props.address`, each defaulting to `''`.
  - `schema`: `shippingAddressCorrectionSchema`.
  - `save`: calls `ordersStore.correctShippingAddress(orderId, …)`. `phone` is only included when it is non-empty.
  - `successKey`: `'shipping-address-form.success'`.
  - `onCorrected`: emits `corrected`.
- **Template**: a `novalidate` form with `data-test="shipping-address-form"` that submits through `submit`. It contains:
  - `v-text-field` inputs for full name, street, city, zip and phone.
  - A `v-select` for country, fed by `countryOptions`.
  - A submit button, disabled while `loading`.
  - An `InlineErrorAlert` showing `addressError`.
- **Field errors**: each field binds `fieldErrorProps(...)`, which receives its errors only while `showFormErrors` is true.
- **Labels**: all labels and the button text come from `t('shipping-address-form.*')`.

## Relationships
- `src/modules/orders/composables/use-address-correction-form.ts`: holds all the form state, validation, submission and country options. This component only wires it up and renders it.
- `src/modules/orders/store.ts`: `useOrdersStore().correctShippingAddress` performs the write.
- `src/modules/orders/schemas.ts`: provides `shippingAddressCorrectionSchema` for validation.
- `src/modules/orders/views/OrderEdit.vue`: the owning page. It renders this form and handles `corrected`.
- `src/modules/orders/tests/shipping-address-form.spec.ts`: the component's tests.
- `src/modules/orders/index.ts`: the module entry point.

## Notes
- `props.address` is read once to seed the form, and an ESLint disable comment marks this as intentional. Later changes to the prop do not update the fields, because the form owns its state afterwards.
- The form does not check whether a correction is currently allowed. That check belongs to the parent.
- The module doc block has `@module` duplicated.
