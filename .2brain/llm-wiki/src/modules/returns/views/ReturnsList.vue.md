---
source: src/modules/returns/views/ReturnsList.vue
source_sha256: 4955e85faa0a716dd946b23a54aa2577271959fcab2706d6f7e4b81a539412cd
context_sha256: 8202d70e7673eec0317ee566c606a8075e5441b46c97789c802635a9b02b0ef4
generated_at: 2026-12-14T12:40:29.024613+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/views/ReturnsList.vue

## Purpose
The returns list page. It wires the returns store's paginated search to a filter form (status, reason, proof of sending, page size) and a pager. Customers and staff share the page, and the server decides which returns each one sees.

## Key elements
- **Two script blocks**: a plain `<script>` sets the component `name` to `ReturnsListPage` (for devtools and `<KeepAlive>`). `<script setup>` holds the logic.
- **`statusOptions` / `reasonOptions` / `proofOptions`**: computed select choices. Each starts with an "any" entry whose value is `null`, because Vuetify reads an `undefined` value as "use the title". Status and reason options are built from `Object.values(ReturnStatus)` and `Object.values(ReturnReason)`. Proof has any, with proof (`true`) and without proof (`false`).
- **`statusChoice` / `reasonChoice` / `proofChoice`**: `useAnyFilterChoice` models. The select shows `null`, and the store gets no filter for that field.
- **`isFiltered`**: true when any filter is set. A `proofOfSending === false` filter counts as narrowing. It picks the empty-state wording.
- **`useListUrlState`**: syncs filters, page and page size to the URL, so deep links render filtered and reloads keep the view. It exposes `sync` as `syncUrl`.
- **`watchSearchReturns({ partial: true, onError })`**: returns `search` and `error`. Failures are shown as toasts through `notifyErrorMessages`. `partial: true` merges list rows over any fully cached return without replacing it, so the detail page still reads the whole return.
- **`loadFailed`**: true when the search errored, nothing is loading and there are no rows. This separates a failed load from an empty result.
- **`useListSearch`**: provides `handleSearch` and `handleReset`. Both restart from the first page and call `syncUrl`.
- **Template**: a filter form (three `v-select`s, `PageSizeSelect`, `ListSearchActions`). It then shows one of three states:
  - a load-failed `ListEmptyState` with a retry button that calls `search(true)`;
  - an empty state, worded differently when filtered;
  - a list of cards.
  Each card shows the reason, order number, formatted creation date, a status chip and an "open" button linking to the `ReturnTarget` route by `id`. `ListPagination` follows the cards.

## Relationships
- **`src/modules/returns/store.ts`**: `useReturnsStore` supplies `watchSearchReturns` and the reactive `filters`, `pageItemList`, `pageCurrent`, `pageSize`, `pageTotal` and `loading` (via `storeToRefs`).
- **`src/modules/returns/domain/enums.ts`**: `ReturnStatus` and `ReturnReason` generate the filter options and the URL param allow-lists.
- **`src/modules/returns/tests/returns-list-view.spec.ts`**: the spec for this view. The template carries `data-test` hooks such as `filter-status`, `filter-reason`, `filter-proof`, `returns-load-failed`, `returns-load-retry`, `return-item` and `return-open`.
- Shared UI and composables from `@/ui` handle the empty state, pagination, page size and URL state. The page also uses `@/infrastructure/utils` formatters and error helpers, `routerLinkI18n`, `vue-i18n`, and the toolkit notifications store.

## Notes
- The status, reason and proof `v-select`s read their labels from `returns-list-page.*`. The option titles for status and reason come from `returns-form.status-*` and `returns-form.reason-*` keys.
- `isFiltered` relies on truthiness for most filters, so the `false` proof case is checked separately.
