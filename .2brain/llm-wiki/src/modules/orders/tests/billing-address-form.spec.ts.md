---
source: src/modules/orders/tests/billing-address-form.spec.ts
source_sha256: 36adf10176b311605ab16703ce2ff63952673869d6e4cd34cf0ed0722511af5a
context_sha256: bddb1079a78fb1f0f213e96d581496dc66793c2207c9721e3b1b4114980560bc
generated_at: 2026-12-14T11:56:05.041600+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/billing-address-form.spec.ts

## Purpose
Vitest unit spec for the staff "correct the billing address" form (`BillingAddressForm`). It checks that the form starts from the order's current address and validates required fields and the VAT number client-side without calling the API. It also checks the payload shape, and that the form blocks in place when the order's data was erased in the meantime. The actual write belongs to the store, so the spec spies on it.

## Key elements
- `CURRENT`: fixture address (Ada Lovelace, London, GB) passed as the form's `address` prop and used as the baseline for expected payloads.
- `mountForm()`: gets `useOrdersStore()`, spies on `correctBillingAddress` (resolved mock) **before** mounting, then mounts `BillingAddressForm` with `orderId: 'o1'` and `address: CURRENT`. It uses the Vuetify and i18n plugins and returns `{ wrapper, correct }`.
- `beforeEach`: installs a fresh Pinia and loads the `en` locale.
- Test cases in `describe('BillingAddressForm')`:
  - A changed street is sent along with the rest of the address, and `corrected` is emitted once.
  - An emptied required field (city) means no API call and no `corrected` event.
  - Phone is included only when filled in.
  - VAT number is upper-cased (`it01234567890` becomes `IT01234567890`) and included only when present.
  - A VAT number without a country prefix is refused with no call.
  - A rejected call (status 409, code `ORDER_BILLING_LOCKED`, message "This order was erased.") shows the server's message in `[data-test=billing-address-error]` and emits no `corrected`.

## Relationships
- `src/modules/orders/components/BillingAddressForm.vue`: the component under test. The spec drives it through `data-test` selectors (`billing-address-street`, `-city`, `-phone`, `-vat-number`, `-error`), the `form` submit event, and the `corrected` event.
- `src/modules/orders/store.ts`: provides `useOrdersStore`. The spec spies on `correctBillingAddress` and never exercises the real store action.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at module load, before the tests run, to set up module wiring for the test environment.

## Notes
- The store spy must be created before `mount`, as `mountForm` does.
- Optional fields (phone, VAT number) are absent from the payload when empty. The first test's payload does not contain them.
- The spec uses the same spy-the-store approach as the sibling form specs.
