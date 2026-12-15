---
source: src/modules/payments/components/AttentionList.vue
source_sha256: e60440008fc5a5d3de03f39d10e72c4787de53731524706edc2abd9684d143f3
context_sha256: b5c2411fd88403b4f7e4f24e3693618dea6afc8a9fb5d2bcd79fabdced8eb38f
generated_at: 2026-12-14T12:06:02.300094+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/AttentionList.vue

## Purpose
The "Needs attention" tab of the payments module. It lists problems still recorded on a document (so a fixed one disappears on the next read), each with a link to the order and a button that opens the payment's drawer. It only displays. It doesn't repair or refuse anything. Amount mismatches are not shown here, because they are audit rows and not stored state. A note at the bottom points to the audit log instead.

## Key elements
- **Named script block**: a plain `<script>` that gives the SFC `name: 'AttentionList'`, because `<script setup>` can't declare one.
- **`load`**: calls `store.fetchAttention()` and toasts failures through `notifyErrorMessages`. It runs on `onMounted` and from the reload button.
- **`attention`, `loading`**: refs taken from the payments store with `storeToRefs`.
- **`picked` / `drawerOpen`**: the payment shown in the drawer and whether the drawer is open.
- **`openPayment(paymentId)`**: reads the payment with `store.readPayment`, then opens the drawer. Failures are toasted.
- **`handleChanged(payment?)`**: runs when the drawer emits `changed`. It keeps the re-read payment as `picked` and reloads the list.
- **`rows`**: the items plus a synthetic `rowKey` built from kind, order id, refund/dispute/payment id and the index. No item field is unique on its own.
- **`headers`**: columns for problem, since, amount and order. The order column is `synthetic`.
- **`deadlineOf(item)`**: computes days left or days overdue from `refundDueBy` (a refund deadline) or `dueBy` (a dispute evidence deadline). It returns `{ overdue, text }`, or `undefined` when neither date is set. The text comes from i18n keys with a pluralisation count.
- **`orderLink`, `auditLink`**: links that are only produced when the route exists in the build (`useOrderLink`, `linkIfRouted(router, 'AuditLog')`).
- **Template**: a hint with a reload button, an empty state, and a `DataTable` with slots for each column. The table shows failure reason, deadline, refund rule, `exceedsBy` and `alreadyRefunded` when they are present. Below it sit the `PaymentDrawer` and the audit note. Elements carry `data-test` attributes.

## Relationships
- **`src/modules/payments/store.ts`** (`usePaymentsStore`): the source of `attention`, `loading`, `fetchAttention` and `readPayment`.
- **`src/modules/payments/components/PaymentDrawer.vue`**: opened with `v-model` and `:payment`. Its `changed` event triggers a reload of the list.
- **`src/infrastructure/utils/logger.ts`**, **`src/modules/payments/index.ts`**, **`src/modules/payments/views/PaymentsList.vue`** and **`src/modules/payments/tests/payments-tables.spec.ts`**: they are graph neighbors, but this file doesn't import the logger and doesn't reference the others. `PaymentsList.vue` presumably hosts this tab, and the spec presumably covers it through the `data-test` hooks. Neither is visible in this file.
- Other dependencies: `DataTable`, `@/kernel/order-link`, `@/kernel/route-link`, the formatters, `notifyErrorMessages`, and `useNotificationsStore` from `@guebbit/vue-toolkit`.

## Notes
- The deadline count is computed in the page with `Date.now()`, not by the server, because it changes daily while the row doesn't. It uses `Math.ceil`, so a deadline later today counts as 0 days left and isn't overdue.
- Refund deadlines use the `attention-deadline` i18n prefix, and dispute deadlines use `attention-dispute-due`.
- When no order or audit route is registered, the order id is plain text and the audit link is omitted.
