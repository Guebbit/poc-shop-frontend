---
source: src/modules/payments/tests/record-offline-payment-form.spec.ts
source_sha256: 13d3600ccae7c114f9ee0d59120cc37732af85437b13e90f59a4ec5b3a54f6bb
context_sha256: e649b8030d267786e30c2a0844910c90e6bd010a7ceda5781b16d2563072f84d
generated_at: 2026-12-14T12:17:04.672712+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/record-offline-payment-form.spec.ts

## Purpose
Vitest suite for the `RecordOfflinePaymentForm` component. It mounts the real component and spies on the payments store's `recordOfflinePayment` write. This file covers the form's field state, validation and error display. The write itself is covered in `store.spec.ts`. It follows the same pattern as `stock-movement-form.spec.ts`.

## Key elements
- `V_SELECT_STUB`: a plain `<select>` that replaces Vuetify's `VSelect`, so no teleported overlay is involved. It lists `cash` and `bank_transfer`, with `bank_transfer` second. The module comment says `bank_transfer` is the enum's default (first) value, so a change event still moves the model off the default.
- `mountForm(lateTransfer?)`: mounts the form with props `orderId: 'order-1'` and `lateTransfer`. It installs the `vuetify` and `i18n` plugins and the `VSelect` stub.
- `beforeEach`: sets a fresh Pinia and awaits `loadLocale('en')`.
- Test cases:
  - Chosen method and reference are passed to the store call, and `recorded` is emitted once.
  - A late transfer shows the toast "Late transfer recorded — the order stays canceled and a refund is owed."
  - An ordinary recording shows the toast "Payment recorded — the order is paid." Both toasts go through `useNotificationsStore().addMessage`.
  - An empty reference is sent as `undefined`, and the method defaults to `bank_transfer`.
  - A chosen date is sent as a full ISO timestamp. The test checks the year, month and day in local time.
  - `recorded` is not emitted when the API rejects.
  - A refusal that names a field is shown on that field, with no banner (`record-offline-payment-error`).
  - A refusal that names no field shows the in-form error banner.

## Relationships
- `src/modules/payments/components/RecordOfflinePaymentForm.vue`: the component under test, driven through its `data-test` hooks (`record-offline-method`, `record-offline-reference`, `record-offline-received-at`, `record-offline-payment-error`).
- `src/modules/payments/store.ts`: provides `usePaymentsStore`. Its `recordOfflinePayment` method is replaced with a mocked resolve or reject in each test.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at import time to wire the modules into the core.
- `tests/support/unit/fixtures.ts`: `aProblem(status, errors)` builds the rejection values for the API-refusal tests.
- Also uses `@/i18n`, `@/ui/vuetify` and `useNotificationsStore` from `@guebbit/vue-toolkit`.

## Notes
- Tests return promise chains instead of using `async/await`.
- The date test avoids asserting a literal UTC string because the result would depend on the runner's timezone.
- The tests that assert on toasts or rendered errors call `flushPromises()` before asserting.
