---
source: src/modules/payments/tests/payments-list-refused-refund.spec.ts
source_sha256: 9b4d7104ec952a00513b911982eec54dc1a2563b7ae25edf1b5fea163fc8a5de
context_sha256: d85d7bc1de581ccfd4f0a292d5b6273b38a05affaf3b9537b9689435cbc3f9fe
generated_at: 2026-12-14T12:16:13.826139+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/payments-list-refused-refund.spec.ts

## Purpose
An integration-style Vitest spec for the staff payments page (`PaymentsList.vue`) mounted with its real drawer. It checks that after the provider refuses a refund, the drawer stays open and shows the re-read payment, meaning the refused refund and its failure reason. It must not show the stale row the drawer was opened on. Only the table and the navigation drawer's layout are stubbed.

## Key elements
- `router`: a memory-history router built from the real module routes (`collectModuleRoutes(enabledModules)`) under `/:locale`.
- `ROW`: an `aPayment` fixture where the viewer may refund (`actions.refund: true`) and every other action is off or empty. It stands for the row handed to the drawer.
- `REREAD`: the same payment with one `failed` refund (`goodwill`, failure reason `insufficient_funds`, 50.00 EUR). It stands for what the re-read returns.
- `beforeEach`: sets a fresh active Pinia, pushes `/en/sales/payments`, then loads the `en` locale.
- The single test, "shows a refused refund's reason in the drawer it left open":
  - Spies on `usePaymentsStore().refundPayment` to resolve `{ payment: REREAD, refund }`, and on `useDialogStore().confirm` to resolve `true`.
  - Mounts `PaymentsList` with the router, Vuetify and i18n plugins. `PaymentsTable` is stubbed as an empty `<div />`, and `VNavigationDrawer` is stubbed as `<aside><slot /></aside>`.
  - Emits `select` with `ROW` on the stubbed table and asserts that `[data-test="drawer-failure-reason"]` is absent.
  - Clicks `[data-test="drawer-refund"]`, then asserts that the failure-reason element reads "Insufficient funds".

## Relationships
- `src/modules/payments/views/PaymentsList.vue`: the component under test. The test drives it through the table's `select` event and the drawer's refund button.
- `src/modules/payments/store.ts`: `usePaymentsStore().refundPayment` is mocked to return the refused-refund result.
- `src/modules/payments/tests/payment-fixtures.ts`: supplies `aPayment` for building `ROW` and `REREAD`.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` runs at module load, before the router is built.
- `tests/support/unit/mounted-vm.ts`: `emitOn` triggers the `select` event on the stubbed table component.

## Notes
- The test finds the table by component name (`PaymentsTable`), so the stub's `name` must match.
- Other dependencies come from the real app: `src/ui/dialog.ts`, `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` and `@/modules`.
