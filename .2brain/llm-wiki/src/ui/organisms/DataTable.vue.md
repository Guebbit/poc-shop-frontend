---
source: src/ui/organisms/DataTable.vue
source_sha256: 6c2d66737b43810a9273c5aee612dfa49955a344cb03755081dec9e256cb58ca
context_sha256: d59999015f3d1cbb3d59ee1c2134c151186b46c4d9b9c5f1c0bf98150b7fba43
generated_at: 2026-12-14T13:30:53.688076+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/DataTable.vue

## Purpose
A generic (`T extends object`) wrapper around Vuetify's `v-data-table`. It converts the app's `CoreDataTableHeader<T>` definitions into Vuetify headers and forwards only the `header.*` and `item.*` slots the caller provides. It swaps in the accessible `TableLoadingBar`. It adds two opt-in behaviours, single-row selection and sorting. Each is enabled only if the parent binds the matching `update:*` listener.

## Key elements
- **Props**: `headers`, `items`, `caption` (required; becomes the `aria-label` of the wrapping `role="region"`), `itemValue` (default `'id'`), `loading`, `loadingText`, `noDataText`, `rowTest` (default `'list-row'`, used as each row's `data-test`) and `serverSortKeys`.
- **`modelValue`** (`defineModel`): the selected row's `itemValue`.
- **`sortBy`** (`defineModel('sortBy')`): Vuetify's `{ key, order }[]` sort state, passed to `v-model:sort-by`.
- **`isSelectable` / `isSortable`**: computed from the component's own `vnode.props`. They check for `onUpdate:modelValue` and `onUpdate:sortBy` respectively.
- **`customHeaders`**: headers that have a matching `header.<key>` slot. Only these slots are forwarded.
- **`vuetifyHeaders`**: maps headers to Vuetify's shape (`title`, `key`, `width`, `fixed`, `minWidth`, `maxWidth`, `sortable`). `sortable` is true only if `isSortable` is set, the column isn't `synthetic`, and the key is in `serverSortKeys` (when that is given). With `serverSortKeys`, each column also gets `sort: () => 0`.
- **`rowProps`**: per-row `data-test`, a `bg-surface-variant` class on the selected row, and, when selectable, `tabindex=0`, `aria-selected` and an Enter/Space keydown handler. The handler ignores keys pressed inside a child control.
- **`handleRowClick` / `select`**: set `modelValue` to the row's `itemValue` field. They do nothing if the table is not selectable.
- **`getValue`**: reads an arbitrary key off a row.
- **Template**: the region div carries `aria-busy` while loading. `v-data-table` is configured with `items-per-page="-1"`, `hide-default-footer`, `fixed-header` and `mobile-breakpoint="sm"`. Every column gets an `item.<key>` slot, which defaults to the cell value or `EMPTY_VALUE`.

## Relationships
- `src/ui/organisms/ItemDetailLayout.vue` is a graph neighbour. The DataTable source shows no direct interaction with it, so the link is only a dependency-graph relation.
- Its other imports (`TableLoadingBar` for the `#loader` slot, plus the header type and `EMPTY_VALUE` formatter) are outside the listed graph neighbours.

## Notes
- Selection and sorting are detected from the bound listener, not the model's value. Selection reads `vnode.props` because `defineModel` declares the emit, and Vue keeps listeners for declared emits out of `$attrs`.
- Pagination is server-side for every real caller, and the footer is always hidden. Headers are therefore not sortable unless the caller binds `v-model:sort-by`.
- `serverSortKeys` makes sorting server-side. Only the listed columns are sortable, and the local reorder is disabled, so the caller must re-fetch on `sortBy` change.
- `fixed-header` is set so Vuetify doesn't dim header cells while loading (contrast, WCAG 1.4.3). No height is set, so the header never actually sticks.
- `rowTest` exists for pages that show two tables at once, such as `inventory`, so specs can target one of them.
