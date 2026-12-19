---
source: src/modules/payments/tests/payments-list-refused-refund.spec.ts
source_sha256: 6bdd180236f66636c263af189971c6215af594428a1ef687f7f9e243fb30e26a
context_sha256: d85d7bc1de581ccfd4f0a292d5b6273b38a05affaf3b9537b9689435cbc3f9fe
generated_at: 2026-12-19T11:37:43.797012+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/payments-list-refused-refund.spec.ts

## Purpose
An integration-style Vitest spec for the staff payments page (`PaymentsList.vue`) mounted with its real detail drawer. It checks that when the provider refuses a refund, the drawer stays open and shows the payment as re-read after the refund attempt. That means the refused refund record and its failure reason, not the row the drawer was opened with. Only the table and the navigation drawer's layout are stubbed.

## Key elements
- `router`: a memory-history router. It nests `collectModuleRoutes(enabledModules)` under `/:locale`, so it is the real route tree.
- `ROW`: an `aPayment` fixture with `actions.refund: true` and every other action disabled or empty. It stands for the row handed to the drawer.
- `REREAD`: the same payment with one `failed` refund (`r1`, 50.00 EUR, reason `goodwill`, failureReason `insufficient_funds`). It stands for the re-read answer.
- `beforeEach`: sets a fresh active Pinia, pushes `/en/sales/payments`, then calls `loadLocale('en')`.
- The test `shows a refused refund's reason in the drawer it left open`:
  - It spies on `usePaymentsStore().refundPayment` so it resolves with `{ payment: REREAD, refund }`.
  - It spies on `useDialogStore().confirm` so it resolves `true`.
  - It mounts `PaymentsList` with the router, Vuetify and i18n plugins.
  - It stubs `PaymentsTable` (`<div />`) and `VNavigationDrawer` (`<aside><slot /></aside>`).
  - It emits `select` with `ROW` from the table stub and asserts that `[data-test="drawer-failure-reason"]` is absent.
  - It clicks `[data-test="drawer-refund"]`.
  - It asserts that the failure-reason element's text is `Insufficient funds`.

## Relationships
- `src/modules/payments/views/PaymentsList.vue`: the component under test.
- `src/modules/payments/store.ts`: supplies `usePaymentsStore`. Its `refundPayment` is mocked.
- `src/modules/payments/tests/payment-fixtures.ts`: supplies `aPayment`, which builds `ROW` and `REREAD`.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` runs at import time, before the router is built.
- `tests/support/unit/mounted-vm.ts`: `emitOn` fires the `select` event on the stubbed table.

## Notes
- The drawer is not stubbed, so the test goes through its real rendering and the real i18n message for the failure reason.
- The test asserts the failure-reason element is absent before the refund click, so the post-refund appearance is attributable to the refund result.
- The `refund` value in the mock repeats `failureReason: 'insufficient_funds'` explicitly, matching `REREAD.refunds[0]`.
