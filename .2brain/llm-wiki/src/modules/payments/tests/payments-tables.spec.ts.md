---
source: src/modules/payments/tests/payments-tables.spec.ts
source_sha256: d55ce3a66b242671a1bab91e0229f6e4dec9bdf39c80e48e83d924db7ca4c32b
context_sha256: 9e23610ff598b617be0578259d72e6840aa43b0d2a4dea49f071969bd4e8b643
generated_at: 2026-12-19T11:38:00.314019+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/payments-tables.spec.ts

## Purpose
Vitest component suite for the tab bodies of the staff payments page: the all-payments table, the refunds table, and the needs-attention list, plus the awaiting-transfers table. The store's read actions are stubbed. Each test checks what a table asks the API for and what it renders from the answer. Provider references and failure reasons are rendered when present but never requested, because the server sends them to staff only.

## Key elements
- `wireModulesIntoCore()`: called at module load to register the modules before any mount.
- `router`: a memory-history router built from `collectModuleRoutes(enabledModules)` under `/:locale`, so order links resolve to real hrefs.
- `GLOBAL`: shared mount options (router, vuetify, i18n). It stubs `VNavigationDrawer` to a slot-only `<aside>`, since the attention list embeds the payment drawer and the suite renders no `v-layout`.
- `beforeEach`: sets a fresh Pinia, pushes `/en/sales/payments`, and loads the `en` locale.
- Stub helpers, each a `vi.spyOn` on a store read that writes the answer into store state and returns the spy:
  - `answerPaymentsWith` stubs `fetchPaymentsPage`.
  - `answerAwaitingWith` stubs `fetchAwaitingPage`.
  - `answerRefundsWith` stubs `fetchRefundsPage`.
  - `answerCountsWith` stubs `fetchAttentionCounts`.
  - `answerAttentionWith` stubs `fetchAttention`, and also stubs the counts read with an empty answer. Its total defaults to the page length.
- `describe('AwaitingTransfersTable')` covers:
  - the first-page call `(1, 10)`;
  - the deadline, reference, amount and order cells, and the order link;
  - the empty state, "No bank transfer is owed";
  - a distinct load-failed state with a Retry that reads again;
  - a `select` event carrying the clicked row's payment.
- `describe('PaymentsTable')` covers:
  - the row cells (status label, amounts, method, provider, customer, order link);
  - the default query of page 1, 10 per page, and no filters;
  - the full filter set: provider (trimmed), order id, reference, created and received date ranges sent as instants, and amount min/max sent as typed;
  - the `disputed` filter, sent only when ticked;
  - a non-numeric or negative amount being dropped instead of sent as NaN;
  - Reset clearing the filters and reloading;
  - sorting by amount from the header, restarting from the first page. The visible content cuts off partway through this test.

## Relationships
- Mounts `PaymentsTable.vue`, `RefundsTable.vue`, `AwaitingTransfersTable.vue` and `AttentionList.vue`. Only the first two and the awaiting table are exercised in the visible part. The other two are imported for the rest of the suite.
- Spies on the payments store (`src/modules/payments/store.ts`): its fetch actions, and the `paymentsPage`, `awaitingPage`, `refundsPage`, `attention` and count state fields.
- Uses `aPayment` from `src/modules/payments/tests/payment-fixtures.ts` to build payment rows.
- Uses shared unit-test support from `tests/support/unit/`:
  - `wire-modules.ts` provides `wireModulesIntoCore`.
  - `fixtures.ts` provides `aProblem`.
  - `mounted-vm.ts` provides `emitOn`.
  - `fake-session.ts` provides `signInForTest`.
  - The app's `useSessionStore` is also imported.

## Notes
- The tests assert on `data-test` attributes (`awaiting-row`, `payment-row`, `filter-*`, `payments-search-submit` and similar). Renaming these in the components breaks the suite.
- Date filters are asserted as local-time instants: the start of the "from" day, and 23:59:59.999 on the "to" day.
- Amount filters are strings, not numbers.
- Assertions use English strings, so the `en` locale must be loaded in `beforeEach`.
