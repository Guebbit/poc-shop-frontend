---
source: src/modules/orders/views/HeldAccounts.vue
source_sha256: 1398f7219a6b333433c6197c926cb646c1d1288453ad2c9771634216a9a36e34
context_sha256: 01eba2940d505996905fdf6e0c0824c571ef478e13d7f35119544d931bdabe6a
generated_at: 2026-12-14T12:04:05.217681+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/views/HeldAccounts.vue

## Purpose
Staff page listing "held accounts": accounts whose checkout the shop paused or flagged for review. Staff can filter the list, pause any account's checkout (via a row's "Replace the hold" or a picker above the table), end a pause, or mark a flag reviewed. Ending a pause also counts as the review and restarts the count of cancellations.

## Key elements
- **Named script block**: `export default { name: 'HeldAccountsPage' }`, which gives the SFC a stable name for devtools and `<KeepAlive>`. `<script setup>` can't declare one.
- **`store`** (`usePurchaseHoldsStore`): holds `items`, `filters`, `pageCurrent`, `pageSize`, `pageTotal` and `loading`, exposed through `storeToRefs`. Also provides `load`, `placeHold` and `liftHold`.
- **`canManage`**: true when `session.can('update', 'PurchaseHold')`. The place-hold picker card also requires `session.can('read', 'User')`.
- **`heldChoice` / `reviewChoice`** (`useAnyFilterChoice`): map the "any" option (`null`) shown in the selects to no filter (`undefined`) in the store. Choosing `true` sets `filters.held` or `filters.review`.
- **`tableHeaders`**: localized columns for username, email, hold (synthetic), review (`flaggedAt`) and actions (synthetic).
- **`search`**: calls `store.load()`. On failure it sets `loadFailed` and shows an error toast through `notifyErrorMessages`.
- **`useListUrlState`** (`syncUrl`): keeps `held`, `review`, the page and the page size in the URL as query params.
- **`useListSearch`** (`handleSearch`, `handleReset`): applying or clearing filters restarts from the first page and syncs the URL.
- **`useBlockingError`** and **`useRowActions`** (`run`): the write pipeline. A failed place or lift shows in place as `rowActionError`, in an `InlineErrorAlert` above the table.
- **`holdTarget` / `holdDialogOpen`**: the account `{id, name}` the `UserPurchaseHoldDialog` is open for. Closing the dialog clears the target.
- **`useAccountPicker`** (`accountQuery`, `accountOptions`, `searchAccounts`, `pickAccount`): a server-searched account autocomplete. `pickedAccount` and `setPickedAccount` track the selection. `handlePickedHold` opens the dialog for it.
- **`handleSetHold`**: clears the dialog target, then runs `store.placeHold(id, hold)` with a success message.
- **`handleLift`**: runs `store.liftHold(item.userId)` with no confirmation. The success message is "hold lifted" if the row has a hold, otherwise "marked reviewed".
- **`holdLine`**: formats a row's hold as a sentence. It uses a different message for `reason === 'staff'` than for automatic holds, includes the `until` and `setAt` dates, and appends the buyer's note when present.
- **`onMounted`**: runs the initial `search()`.
- **Template**: `#held-accounts-page` containing a filter card (held select, review select, `PageSizeSelect`, `ListSearchActions`), the optional place-hold card, the error alert and a `DataTable` keyed by `userId`. The rest of the template, including the pager and dialog wiring, is not covered here.

## Relationships
- **`src/modules/orders/purchase-holds-store.ts`**: the data source for the list, filters, pagination and the load, place and lift writes.
- **`src/modules/orders/composables/use-account-picker.ts`**: supplies the account search and selection state for the picker card.
- **`src/modules/orders/components/UserPurchaseHoldDialog.vue`**: the dialog for choosing a hold's end date and note. Its result goes to `handleSetHold` as a `PlacePurchaseHoldRequest`.
- **`src/infrastructure/utils/logger.ts`**: a graph neighbor, but the visible part of this file doesn't use it.
- **`src/modules/orders/views/OrdersList.vue`**: a sibling view in the same module. No interaction is visible in the shown code.
- **`src/modules/orders/tests/held-accounts-view.spec.ts`**: the view's test spec.
- Shared helpers come from `@/infrastructure` (session, error notifications, date formatting, `useBlockingError`) and `@/ui` (composables, `DataTable`, and the pagination, search and alert molecules).

## Notes
- Failures are reported in two ways. A failed list load is a toast plus `loadFailed`, so an empty table can say it failed rather than "nothing held". A failed place or lift is shown inline above the table.
- The `onMounted` call adds `.catch(() => undefined)` only to close the promise chain, because `search` already handles its own errors.
- The "held" filter has only "all" and "yes" options, so the `false` state is never offered.
- Lifting is deliberately unconfirmed. The code comment says it only favours the buyer and can be undone by pausing checkout again.
