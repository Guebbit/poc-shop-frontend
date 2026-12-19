---
source: src/modules/payments/components/AttentionList.vue
source_sha256: 7cb0a3aa25b610cb19277f30a6920926d99d67611f3d111153214e720be26880
context_sha256: d21e7cac869831365f01e00781a94a54fa13871843c19350bfadc291bccbbdaf
generated_at: 2026-12-19T11:34:50.765035+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/AttentionList.vue

## Purpose
The "Needs attention" tab of the payments list. It shows only problems still recorded on a document, so a fixed one disappears on the next read. One kind of problem is shown at a time, chosen from a picker that displays a count per kind, and the server pages the results. Rows link to the order, where the existing actions live. Some problems can be acted on here: opening the payment drawer, or marking a payment reconciled.

## Key elements
- **Named script block**: `export default { name: 'AttentionList' }` gives the component a stable name. `<script setup>` can't declare one.
- **`KINDS` / `kind` / `chosen`**: `KINDS` is every `PaymentAttentionKind` value. `kind` is the kind currently shown. `chosen` records that the staff member picked a kind, so late-arriving counts don't override it.
- **`usePagedTable(attentionTotal, …)`**: supplies `page`, `pageTotal` and `load` (aliased `loadPage`). The fetch callback calls `store.fetchAttention(kind, page, pageSize)`.
- **`filters` + `useListUrlState`**: syncs kind and page to the URL under the `attention-` prefix. The prefix is needed because other payments tabs share the query string. Setting `filters` from the URL marks `chosen`.
- **`loadCounts` / `load`**: `loadCounts` reads every kind's count and toasts failures. `load` re-reads the page and the counts together.
- **`selectKind` / `kindChoice`**: `kindChoice` is the picker's model. Choosing a kind marks `chosen`, switches kind, resets to page 1 (a page watch does the read when the page was not already 1) and syncs the URL.
- **`kindOptions`**: picker items, each titled with its count once the counts are known.
- **`onMounted`**: loads the counts, then jumps to the first kind with rows unless the user already chose one.
- **Drawer state** (`picked`, `drawerOpen`, `openPayment`, `handleChanged`): `openPayment` reads the payment by id and opens `PaymentDrawer`. `handleChanged` keeps the re-read payment and reloads the list.
- **Reconcile state** (`reconciling`, `reconcileBusy`, `canReconcile`, `handleReconcile`): `canReconcile` is `session.can('update', 'Payment')`. `handleReconcile` blocks double submits, calls `store.reconcilePayment(id, reason)`, and toasts success or failure. It then reloads, and steps back a page if the current page is left empty.
- **`rows` / `headers`**: `rows` adds a synthetic `rowKey`, because nothing on an item is unique by itself. `headers` defines the columns: problem, since, amount, order.
- **`deadlineOf`**: returns days left or days overdue plus an `overdue` flag. It uses `refundDueBy` (a refused refund's legal pay-back deadline) or `dueBy` (a dispute's evidence deadline). It returns `undefined` when neither exists.
- **`orderLink` / `auditLink`**: the order link comes from `useOrderLink()`. The audit link is built only if the `AuditLog` route exists, via `linkIfRouted`. Both are absent when the build has no such page.
- **Template**: a root `data-test="payments-attention"`, a hint, a `v-select` kind picker, and a reload button. The rest of the template is not shown here.

## Relationships
- **`src/modules/payments/store.ts`** (`usePaymentsStore`): the data source. It provides `attention`, `attentionTotal`, `attentionCounts`, `loading`, `fetchAttention`, `fetchAttentionCounts`, `reconcilePayment` and `readPayment`.
- **`src/modules/payments/enums.ts`**: `PaymentAttentionKind` supplies the picker's kinds.
- **`src/modules/payments/composables/use-paged-table.ts`**: provides the paging state and the load function.
- **`src/modules/payments/components/PaymentDrawer.vue`**: opened for a payment, for example when a refund owed by hand needs "Mark returned". Its change event feeds `handleChanged`.
- **`src/modules/payments/components/ReconcilePaymentForm.vue`**: collects the reason that `handleReconcile` submits.
- **`src/modules/payments/views/PaymentsList.vue`**, **`src/modules/payments/index.ts`** and **`src/modules/payments/tests/payments-tables.spec.ts`**: neighbors in the dependency graph. The visible code doesn't show how they use this component.
- **`src/infrastructure/utils/logger.ts`**: a graph neighbor, but the visible portion doesn't import it. The file does import `notifyErrorMessages`, `formatCurrency`/`formatDateTime`, `useSessionStore`, `useListUrlState`, `DataTable` and `ListPagination` from shared modules. It uses `@guebbit/vue-toolkit` for toasts.

## Notes
- An amount mismatch is deliberately not listed. It is an audit row, not stored state, so the tab points to the audit log instead.
- Reconciling a payment refunded past what was paid moves no money. It only records a reason.
- Deadline day counts are computed on the page, not by the server. They change daily while the row doesn't.
- `kindChoice`'s setter and `onMounted` call `loadPage`/`loadCounts` with `void`, and ESLint floating-promise rules are disabled there. Those functions record or toast their own failures.
