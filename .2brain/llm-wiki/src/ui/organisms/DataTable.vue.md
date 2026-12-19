---
source: src/ui/organisms/DataTable.vue
source_sha256: 6c2d66737b43810a9273c5aee612dfa49955a344cb03755081dec9e256cb58ca
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:57:43.523846+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/DataTable.vue

## Purpose
A generic (`T extends object`) wrapper around Vuetify's `v-data-table`. It converts the app's `CoreDataTableHeader<T>` definitions into Vuetify headers, forwards the `header.*` and `item.*` slots the caller provides, and replaces Vuetify's loader with the accessible `TableLoadingBar`. It also offers two opt-in behaviours, single-row selection and sorting, which the component enables by checking whether the matching `update:*` listener is bound.

## Key elements
- **Props**
  - `headers` and `items` supply the columns and rows.
  - `caption` is required. It becomes the `aria-label` of the wrapping `role="region"` div.
  - `itemValue` defaults to `'id'`.
  - `loading`, `loadingText` and `noDataText` are passed to Vuetify. The text props are deliberately left without defaults, so Vuetify's localised strings apply.
  - `rowTest` defaults to `'list-row'` and is put on every row as `data-test`.
  - `serverSortKeys` switches sorting to server mode.
- **`modelValue`** (`defineModel`): the selected row's `itemValue`.
- **`sortBy`** (`defineModel('sortBy')`): Vuetify's `{ key, order }[]` sort state, bound with `v-model:sort-by`.
- **`isSelectable` / `isSortable`**: read `getCurrentInstance()?.vnode.props` for `onUpdate:modelValue` and `onUpdate:sortBy`.
- **`customHeaders`**: the headers for which the caller supplied a `header.<key>` slot.
- **`vuetifyHeaders`**: maps each header to `title`, `key`, `width`, `fixed`, `minWidth`, `maxWidth` and `sortable`. With `serverSortKeys` set, it also adds `sort: () => 0`.
- **`getValue`**: reads an arbitrary key off a row.
- **`select`**: writes the row's `itemValue` to `modelValue`, and does nothing when selection isn't enabled.
- **`rowProps`**: gives each row `data-test`, a `bg-surface-variant` class when selected, and `tabindex`, `aria-selected` and an Enter/Space `onKeydown` when selectable.
- **`handleRowClick`**: selects the clicked row.
- **Template**: forwards `header.<key>` slots only for `customHeaders`. It forwards `item.<key>` slots for every header, with `item`, `value` and `column` as slot props. The fallback content is the cell value, or `EMPTY_VALUE` when it is null or undefined.

## Relationships
- The dependency graph lists no neighbours for this file, so no cross-file interactions are documented here.
- Within the file, it wraps the global Vuetify `v-data-table` component.

## Notes
- Selection and sorting are detected from the bound listener, not from the model's value. `defineModel` can't tell a bound model from an unbound local ref. Selection is read off the vnode rather than `useAttrs()`, because Vue keeps listeners for declared emits out of `$attrs`.
- A header is sortable only when `v-model:sort-by` is bound, the header has no `synthetic` property, and either `serverSortKeys` is unset or it includes the header's key.
- With `serverSortKeys`, Vuetify's local reorder is turned off. A click only reports the new `sortBy`, so the caller must re-fetch.
- Pagination is not handled here: `items-per-page="-1"` and `hide-default-footer` are set, so all passed items render with no footer.
- `fixed-header` is set so that Vuetify doesn't dim header cells while loading (WCAG 1.4.3). The table has no height, so the header never actually sticks.
- `mobile-breakpoint="sm"` is needed because Vuetify's `mobile` prop defaults to `false`. It enables the stacked card-per-row layout below 600px.
- `aria-busy` is set on the region wrapper, not on the table.
- `rowTest` lets a page with two tables (`inventory`) tell their rows apart in specs.
