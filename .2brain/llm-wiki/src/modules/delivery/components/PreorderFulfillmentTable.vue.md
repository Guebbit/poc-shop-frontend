---
source: src/modules/delivery/components/PreorderFulfillmentTable.vue
source_sha256: bc33f2326bd82c30c84406f132bd72e3fc70601c95c6510425cd4646762141ab
context_sha256: bb3589ca5f13e92e0de6061e7d264256ef640e7b346cc1f79162aad114257560
generated_at: 2026-12-14T11:08:22.552722+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/components/PreorderFulfillmentTable.vue

## Purpose
The second tab of the preorder board. It lists fulfillment orders made from preorders, one row per order, showing the buyer, products, paid/agreed/expected dates, state and last notice. It offers filters for state, "Late" and "Due soon", plus a product filter passed in from the neighbouring products tab. Late and due-soon are evaluated by the server and are not recomputed in the component.

## Key elements
- **Named script block**: a plain `<script>` exports `name: 'PreorderFulfillmentTable'`, because `<script setup>` cannot declare a name.
- **Props** `productId`, `productLabel`: the product the board is narrowed to and the name shown for it. Both come from the parent page.
- **Emit** `clearProduct`: fired when the product chip's close button is pressed.
- **`filters`** (ref) with computed accessors `state`, `lateOnly` and `dueSoonOnly`: the filters are kept in one object so the URL can carry them. A missing key means "show everything".
- **`page`** (ref, 1-based) with `PAGE_SIZE = 10` and `pageTotal`, which is derived from `preorderBoardTotal`.
- **`DUE_SOON_DAYS = 7`**: the look-ahead window. It is sent as `dueWithin` and shown in the filter label.
- **`STATES`**: `Object.values(PreorderFulfillmentState)`, used for the select options and for URL validation.
- **`useListUrlState`**: syncs filters and page to the URL under the `fulfillment-` prefix. Its params are `state`, `late` and `dueSoon`.
- **`load()`**: calls `store.fetchPreorderBoard` with page, pageSize, state, productId, `late` and `dueWithin`. A false switch is sent as `undefined`. Failures go to `notifyErrorMessages` as toasts.
- **Watchers**:
  - A change in state, late, due-soon or `productId` resets to page 1. If the page is already 1, it calls `syncUrl()` and `load()`.
  - A `page` change calls `load()`.
  - `onMounted` also calls `load()`.
- **`stateOptions` and `stateChoice`**: the select options have "any" first, with value `null`. `stateChoice` comes from `useAnyFilterChoice` and maps "any" to `undefined`.
- **`headers`**: columns for order, buyer (synthetic), products (synthetic), paid at, agreed, expected, state and last notice.
- **`orderLink`** (`useOrderLink`): resolves an order's route, or nothing if the build ships no order page. The order number is then rendered as a plain span.
- **`STATE_COLORS`**: maps each state to a chip colour (`waiting` has none, `allocated` info, `shipped` success, `canceled` error). `satisfies Record<PreorderFulfillmentState, …>` makes a new state fail the type check.
- **Template**:
  - A filter card holds the state select, the late and due-soon switches, and a closable product chip.
  - A hint about the paid-at ordering appears when there are rows.
  - A `v-empty-state` shows when there are no rows and nothing is loading.
  - Otherwise a `DataTable` renders the rows through per-column slots:
    - The order number is a link, with `#n` when `number > 1`.
    - The buyer shows the email, and the products show as "title × quantity" lines.
    - The expected date shows "no date yet" when it is absent.
    - A "slipped N days" note appears when `slippedDays > 0`.
  - The rest of the template is not shown here (`ListPagination` is imported).

## Relationships
- **`src/modules/delivery/store.ts`**: `useDeliveryStore` supplies `preorderBoard`, `preorderBoardTotal` and `loading` through `storeToRefs`, and the `fetchPreorderBoard` action.
- **`src/modules/delivery/enums.ts`**: `PreorderFulfillmentState` defines the filter options, the URL values and the `STATE_COLORS` keys.
- **`src/infrastructure/utils/logger.ts`**: it is not imported directly in the visible code.
- **`src/modules/delivery/index.ts`**: the module entry point. The visible code does not show how it uses this component.
- **`src/modules/delivery/tests/preorder-fulfillment-table.spec.ts`**: the spec for this component. It likely relies on the `data-test` hooks such as `preorder-orders`, `preorder-filter-state`, `preorder-filter-late`, `preorder-filter-due-soon` and `preorder-order-row`.
- **Shared UI and kernel**: it uses `DataTable`, `ListPagination`, `useListUrlState`, `useAnyFilterChoice`, `useOrderLink`, the formatters, `notifyErrorMessages`, and `useNotificationsStore` from `@guebbit/vue-toolkit`.

## Notes
- Filter changes reset to page 1. Updating the URL is left to `useListUrlState` when the page changes. At page 1 the watcher calls `syncUrl()` itself.
- The `fulfillment-*` URL prefix leaves the page's own keys (tab and product filter) untouched.
- The `// eslint-disable` comments on the page watcher and `onMounted` mark `load` as handling its own failures.
- The expected date may be missing, so the UI covers the "no date yet" case.
