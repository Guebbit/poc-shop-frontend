---
source: src/modules/orders/tests/shipping-address-form.spec.ts
source_sha256: 820890a7ad08d478a77422f90b73d8b70c6635271e49476702d8c4b6e27954e4
context_sha256: fa89747f43cfcc68643cfe933c81ec2d4df01fb2dd8372e6d64e8576c437d1c2
generated_at: 2026-12-14T12:02:32.867173+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/shipping-address-form.spec.ts

## Purpose
Vitest spec for the staff "correct the shipping address" form (`ShippingAddressForm`). It checks that the form starts from the order's current address, refuses an empty required field without calling the API, sends the whole address (leaving out the optional phone when empty), and blocks in place when the order's address is locked. The write itself belongs to the store, so the spec spies on it, as the sibling form specs do.

## Key elements
- `CURRENT` – fixture address (Ada Lovelace, London, GB) with no phone, passed to the form as the order's current address.
- `mountForm()` – gets `useOrdersStore()`, spies on `correctShippingAddress` (resolved with `undefined`) **before** mounting, then mounts the form with props `orderId: 'o1'` and `address: CURRENT`. It installs the vuetify and i18n plugins and returns `{ wrapper, correct }`.
- `beforeEach` – sets a fresh active Pinia and loads the `en` locale.
- Test cases in `describe('ShippingAddressForm')`:
  - **Changed field** – edits the street and submits. Expects `correctShippingAddress('o1', { ...CURRENT, street: <new> })` and one `corrected` event.
  - **Empty required field** – clears the city and submits. Expects no store call and no `corrected` event.
  - **Phone** – sets a phone and submits. Expects the call to include `phone`. The other tests expect it absent when empty.
  - **Locked address** – the store rejects with `status: 409` and an `ORDER_ADDRESS_LOCKED` error ("This order has shipped."). Expects `[data-test=shipping-address-error]` to contain "has shipped" and no `corrected` event.

## Relationships
- `src/modules/orders/components/ShippingAddressForm.vue` – the component under test, driven through `data-test` selectors (`shipping-address-street`, `-city`, `-phone`, `-error`), the `form` submit, and the `corrected` event.
- `src/modules/orders/store.ts` – provides `useOrdersStore`. The spec replaces its `correctShippingAddress` action with a spy and does not exercise the real store write.
- `tests/support/unit/wire-modules.ts` – `wireModulesIntoCore()` is called once at module load, before any test runs. The spec also imports `@/i18n` and `@/ui/vuetify` for setup.

## Notes
- The store action is spied before `mount` so the component uses the spy.
- The `409` test overrides the spy with `mockRejectedValue` after mounting, using an error object that carries `status` and an `errors` array. The test expects the form to display the server's message.
