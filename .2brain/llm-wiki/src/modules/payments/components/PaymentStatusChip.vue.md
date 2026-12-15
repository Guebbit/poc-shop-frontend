---
source: src/modules/payments/components/PaymentStatusChip.vue
source_sha256: b3ff8328db75181e5e7092fdf85809c607d96a898a93946de906e2e9b75fe5e3
context_sha256: c20a505d07efa85330c3df7dbc15257caf4b243db3e2f362582cbd3debdfd566
generated_at: 2026-12-14T12:08:23.009390+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/PaymentStatusChip.vue

## Purpose
Renders a payment's `displayStatus` as a small, tonal, coloured Vuetify chip. The label is the server-derived status and is deliberately not recomputed from `status` or `amountRefunded`, because a pending refund would look finished if inferred from the amounts alone.

## Key elements
- **Named script block** (`export default { name: 'PaymentStatusChip' }`): gives the SFC a stable name for devtools and `<KeepAlive>`. `<script setup>` cannot declare a name itself.
- **`status` prop** (`PaymentDisplayStatus`, required): the value of `Payment.displayStatus`.
- **`COLORS`**: maps each `PaymentDisplayStatus` to a theme colour.
  - `incomplete` and `refund_pending` map to `warning`.
  - `pending` maps to `info`.
  - `succeeded` maps to `success`.
  - `partially_refunded` and `refunded` map to `secondary`.
  - `failed` maps to `error`.
  - `canceled` maps to `undefined`, so the chip keeps its default colour.
  - `satisfies Record<PaymentDisplayStatus, ThemeColor | undefined>` makes a status added to the contract fail the type check instead of rendering grey.
- **`label`** (computed): looks up the i18n key `payments-list-page.display-status-${status}`. If `i18n.te` finds the key, it returns the translation. Otherwise it returns the raw status string.
- **Template**: a `<v-chip>` with `size="small"`, `variant="tonal"`, `class="shrink-0"` and `data-test="payment-status"`.

## Relationships
- Imports `PaymentDisplayStatus` from `@types` and `useI18n` from `vue-i18n`, and also imports the `ThemeColor` type from the UI types module.
- `src/modules/payments/components/PaymentDrawer.vue`, `src/modules/payments/components/PaymentPanel.vue` and `src/modules/payments/components/PaymentsTable.vue` are neighbors in the same module's component folder. They are the likely consumers that show a payment's status, but their code isn't visible here.
- `src/modules/payments/index.ts` is the module's entry point, and `src/modules/payments/tests/payment-status-chip.spec.ts` is the spec for this component. Neither is shown here, so the exact export or test coverage is unconfirmed. The `data-test="payment-status"` attribute is the obvious hook for tests.

## Notes
- The fallback to the raw status is intentional. A newer backend may send a status that this build's contract and translations don't list yet.
- Even in that case `COLORS[status]` is `undefined`, so the chip falls back to the default colour.
- The i18n keys live under the `payments-list-page` namespace, even though the chip is also usable outside the list page.
