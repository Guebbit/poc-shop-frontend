---
source: src/modules/payments/tests/payment-drawer.spec.ts
source_sha256: b706f4da12503687dcd06d2ffe5eeb1a357d1858ea2f77f79ac9ce333eb68e46
context_sha256: 6aaa35f6d5e1ffe1ac670b126d99b4bda9a8caf71a26b0c88c0e40504ed792c7
generated_at: 2026-12-19T11:37:07.547791+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/payment-drawer.spec.ts

## Purpose
Vitest spec for the `PaymentDrawer` component. The drawer shows what a payment row can't: refunds, provider references, the card, disputes, and the actions the server allows. Refunds go through the existing endpoint, are gated on `actions.refund`, and need confirmation first.

## Key elements
- **`router`**: a memory-history router built from the real module route tree (`collectModuleRoutes(enabledModules)`) under `/:locale`. This lets the "open order" link resolve.
- **`SETTLED_REFUND`**: a succeeded `Refund` record (`r-new`, 100.00 EUR). Specs use it as the stubbed store answer.
- **`FULL`**: a `Payment` built with `aPayment`. It has a provider ref `pi_abc123`, card last4 `4242`, `refund_pending` status, `actions.refund: true`, and one failed refund `r1` (`re_987`, `insufficient_funds`).
- **`mountDrawer(payment)`**: mounts `PaymentDrawer` open (`modelValue: true`) with the router, vuetify and i18n plugins. It stubs `VNavigationDrawer` as a plain `<aside><slot/></aside>`, because the real one needs a `v-layout`.
- **`beforeEach`**: sets a fresh Pinia, clears mocks, pushes `/en/sales/payments` and loads the `en` locale.
- **`ended(status)` / `refused(status)`**: helpers that build a lost or won chargeback. `refused` also builds a payment whose refund failed with `disputed`, with `settleRefundByHand` and `cancelRefund` both offering `r1`.
- **Specs in `describe('PaymentDrawer')`**:
  - Displays the provider ref, masked card (`•••• 4242`), refund amount and ref, and the failure reason ("Insufficient funds").
  - Omits the provider ref when the server didn't send it.
  - Shows "Reversed by the provider on" for reversed refunds.
  - Shows the dispute banner, and hides the refund button when `actions.refund` is false.
  - Shows no banner without disputes, and shows the empty-refunds marker for a payment with no refunds.
  - Links to `/orders/o1/edit`.
  - Offers the refund button only when `actions.refund` is true.
  - A nested `describe('a refund refused as disputed')` covers the hints and button emphasis:
    - After a lost chargeback, Mark returned is the flat (primary) button and Cancel refund is tonal, with the "pay the small rest outside the app" hint.
    - After a won chargeback it is the reverse, with the "refund the buyer by card" hint.
    - No won hint appears when only Mark returned is offered.
    - No hint appears when neither button is offered.
  - Refund flow:
    - After confirmation it calls `refundPayment` with `orderId: 'o1'`, emits `changed` with the re-read payment, and emits `update:modelValue` `false`.
    - The drawer stays open when the provider refuses the refund, but `changed` still fires once.
    - A double click calls confirm and refund once each.
    - A declined confirmation does nothing.

## Relationships
- **`src/modules/payments/components/PaymentDrawer.vue`**: the component under test. The specs rely on its `data-test` hooks, its `changed` and `update:modelValue` events, and its `payment` and `modelValue` props.
- **`src/modules/payments/store.ts`**: `usePaymentsStore().refundPayment` is spied on and mocked to return `{ payment, refund }`.
- **`src/modules/payments/tests/payment-fixtures.ts`**: provides `aPayment`, the base payment builder.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` runs once at import time, before the route tree is collected.
- **`tests/support/unit/fixtures.ts`**: `aProblem` is imported. It isn't used in the visible part of the file.
- Outside the neighbor list, the spec also uses `useDialogStore().confirm` (spied), `i18n`/`loadLocale`, the vuetify instance, `collectModuleRoutes` and `enabledModules`.

## Notes
- The store is stubbed with `vi.spyOn`, so no real refund request is made.
- The suite is driven by server-provided `actions` flags. The drawer is expected to show only the buttons the server offers.
- Assertions on button emphasis use Vuetify class names (`v-btn--variant-flat` and `v-btn--variant-tonal`).
- `FULL.actions` is spelled out in full in two places. Other specs spread it and override single flags.
