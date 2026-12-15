---
source: src/modules/payments/tests/payments-tables.spec.ts
source_sha256: 67fbbff38410ce59ea5aedc0463ce44080fadf9d020553643886ed4c7af3458c
context_sha256: 9fb4d4ebf767d263845a004b72e557144e94c5900884d7c6c83789d62b4a9f8d
generated_at: 2026-12-14T12:16:49.932404+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/payments-tables.spec.ts

## Purpose
Vitest component suite for the three tab bodies of the staff payments page: all payments, refunds, and needs attention. The suite also covers the awaiting-transfers table. The store's read actions are stubbed, so each test checks what a table asks the API for and what it renders from the answer. Provider references and failure reasons are rendered when present but never requested, because the server sends them to staff only.

## Key elements
- `router`: a memory-history router built from the real module route tree (`collectModuleRoutes(enabledModules)` under `/:locale`), so order links resolve to real hrefs.
- `GLOBAL`: shared mount options. It installs the router, vuetify and i18n, and stubs `VNavigationDrawer` to a slot-only `<aside>`. The attention list embeds the payment drawer, which needs a `v-layout` this suite doesn't render.
- `beforeEach`: sets a fresh Pinia, navigates to `/en/sales/payments`, and loads the `en` locale.
- `answerPaymentsWith`, `answerAwaitingWith`, `answerRefundsWith`, `answerAttentionWith`: spy on `fetchPaymentsPage`, `fetchAwaitingPage`, `fetchRefundsPage` and `fetchAttention`. Each writes the given items (and totals, where the store has them) into the store and resolves with them. Each returns the spy for call assertions.
- `describe('AwaitingTransfersTable')`:
  - Requests page 1 with size 10 (`toHaveBeenCalledWith(1, 10)`).
  - Rows show the reference, order number and amount, plus an order link.
  - The empty state reads "No bank transfer is owed".
  - A rejected read shows a distinct load-failed state instead of the empty message, and Retry reads again.
  - Clicking a row emits `select` with that payment.
- `describe('PaymentsTable')`, in the part of the file shown:
  - Row content: status label, amounts, method, provider, customer email, and an order link to `/orders/o1`.
  - The default query is page 1, size 10, with no filters.
  - All filters are sent on submit. Dates become instants: start of the day for "from" and 23:59:59.999 for "to". Amounts are sent as typed.
  - The `disputed` filter is `true` only when ticked, otherwise `undefined`.
  - Invalid amounts such as `-5` are dropped instead of sent as NaN.
  - Reset clears the filters and reloads.
  - Clicking the Amount header sorts by `['amount']` from page 1.
  - A column the API can't sort by is not sortable.

## Relationships
- Mounts `AwaitingTransfersTable.vue`, `PaymentsTable.vue`, `RefundsTable.vue` and `AttentionList.vue`. The refunds and attention tests lie beyond the portion of the file shown.
- Uses `usePaymentsStore` from `src/modules/payments/store.ts` and replaces its fetch actions with spies. It also assigns store state directly (`paymentsPage`, `paymentsTotal`, `awaitingPage`, `awaitingTotal`, `refundsPage`, `refundsTotal`, `attention`).
- Builds test data with `aPayment` from `src/modules/payments/tests/payment-fixtures.ts`.
- Imports `aProblem` from `tests/support/unit/fixtures.ts`, and calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` at load time.
- Also imports the app's `i18n`/`loadLocale`, the `vuetify` instance, `collectModuleRoutes` and `enabledModules`, and `useNotificationsStore` from `@guebbit/vue-toolkit`.

## Notes
- The tests assume English strings, for example "Partially refunded", "Card", "No bank transfer is owed" and the `€50.00` format.
- Selectors use `data-test` attributes, for example `payment-row`, `filter-*` and `payments-search-submit`.
- Date filter assertions use local-time `Date` constructors, so they are meant to hold in whatever timezone the tests run in.
