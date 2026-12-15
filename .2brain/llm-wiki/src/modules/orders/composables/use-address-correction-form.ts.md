---
source: src/modules/orders/composables/use-address-correction-form.ts
source_sha256: 983d8fde402f43445a3b6f6ecab6480776e588d82387a22743f33fcc5dc5f6cf
context_sha256: 7296988c2127acdf31f9e0842a3002b8e41dbc1efc6439caf20151b2452267e4
generated_at: 2026-12-14T11:52:16.261384+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/composables/use-address-correction-form.ts

## Purpose
Shared plumbing for the two staff address-correction forms (shipping and billing). It provides validated form state, country options, a submit handler that saves and reports the outcome, and an in-place "blocked" message for a refusal the page's own `actions` flag didn't prevent. Each form keeps its own fields and its own save call, because shipping and billing use different endpoints and bodies.

## Key elements
- **`AddressCorrectionOptions<T extends Record<string, string>>`**: the options interface.
  - `initial`: the starting fields, which are the order's current address.
  - `schema`: a zod schema used for validation.
  - `save(values)`: the write. It returns a promise and rejects if the server refuses.
  - `successKey`: the locale key of the success toast.
  - `onCorrected`: a callback so the owning page can re-read the order.
- **`useAddressCorrectionForm(options)`**: the composable. It wraps `useStructureFormValidation` from `@guebbit/vue-toolkit`. It returns:
  - `formElement`: a ref to the `<form>`, passed to the validation for native-validity wiring.
  - `form`, `formErrors`, `showFormErrors`: the field state and error state.
  - `countryOptions`: a computed list of `{ value, title }` for every code in `ISO_COUNTRY_CODES`. Titles come from `countryLabel` for the current locale and are sorted with `localeCompare`.
  - `loading`: taken from the orders store, used to disable submit while a call is in flight.
  - `addressError`: the blocked message, from `useBlockingError`.
  - `submit`: the handler to bind to the form.

## Relationships
- **`src/modules/orders/store.ts`**: uses `useOrdersStore()` and reads its `loading` flag through `storeToRefs`.
- **`BillingAddressForm.vue` / `ShippingAddressForm.vue`**: the two forms this composable serves. They supply their own `initial`, `schema` and `save`, and bind the returned state. The file's docs describe this arrangement, but the file doesn't import either component.
- **`src/infrastructure/utils/logger.ts`**: this file doesn't import or use it, so the file shows no interaction.

## Notes
- Validation runs with `revalidateOn: locale`, so error messages are re-validated when the locale changes. Invalid submits show a `generic.fix-errors` toast.
- Submit flow: `handleSubmit` runs, `clearAddressError()` clears any earlier blocked message, then `options.save(values)` is called. On success it shows the `successKey` toast and calls `onCorrected()`.
- On failure, `applyServerErrors` maps server errors onto the fields. Any error it can't map (`onUnmapped`) goes to `reportAddressError`, which blocks the form in place through `addressError`.
- `loading` is the orders store's shared flag, not one local to this form.
