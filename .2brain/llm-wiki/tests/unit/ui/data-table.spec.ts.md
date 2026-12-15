---
source: tests/unit/ui/data-table.spec.ts
source_sha256: 5e3062f3d585697718f3c7c2ba3a4a3fb10dbb69817d834c4d23663d68595fe1
context_sha256: b5a646282845c91c8a6fd5aca21e1755b508a8135fd65614a472e8f61ffceac7
generated_at: 2026-12-14T15:08:17.618600+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/data-table.spec.ts

## Purpose
Unit tests for the `DataTable.vue` organism (`src/ui/organisms/DataTable.vue`). They pin the accessible behavior that list pages rely on without re-checking it themselves: the table has a name, headers are only sortable when a caller bound a sort model, and selectable rows are keyboard-reachable.

## Key elements
- `mountTable(props, attributes)`: helper that mounts `DataTable` with default `headers`, `items` and `caption: 'Things'`, plus the `vuetify` and `i18n` plugins. It casts the typed headers to `CoreDataTableHeader<object>[]` because the generic component's mount signature only knows `object`.
- `selectable` / `sortBound`: attrs containing the `onUpdate:modelValue` and `onUpdate:sortBy` listeners. The table infers selectability and sortability from the presence of these listeners.
- Fixtures: `Row`, `headers` (a `name` data column plus a synthetic `actions` column) and `items` (Alpha and Beta).
- Test groups:
  - **Name and busy flag**: the `[role=region]` gets `aria-label` from the caption. `aria-busy` is set only while `loading` is true.
  - **Headers**:
    - With no sort binding, headers have no `v-data-table__th--sortable` class and no `tabindex`.
    - Once a sort is bound, field columns become sortable with `tabindex="0"`. Synthetic columns stay inert.
    - With no rows, the loading text and the no-data text come from Vuetify's own translator (`$vuetify.dataIterator.loadingText` and `$vuetify.noDataText`), not hard-coded English. The no-data test switches the locale to `it`.
  - **Server sort**:
    - With `serverSortKeys`, only the listed columns are sortable.
    - With `serverSortKeys`, rows keep the order they were given, because the server did the sorting.
    - Without `serverSortKeys`, rows are sorted client-side.
  - **Keyboard selection**:
    - Without a `v-model` listener, rows have no `tabindex` or `aria-selected`.
    - With one, rows get `tabindex="0"` and `aria-selected`. Enter and Space each emit `update:modelValue` with the row id.
    - Keydown inside a control within a row (for example a button in the `item.actions` slot) is ignored.
    - The row matching `modelValue` is marked `aria-selected="true"`.
  - **Header options and loading**: a `fixed: 'start'` header renders the `v-data-table-column--fixed` class on both `th` and `td`. The table uses `v-table--fixed-header` while loading.

## Relationships
- Imports `nextRenderTick` from `tests/support/unit/mounted-vm.ts`. It is awaited after mounting in the "marks the selected row" test so the selected state renders before the assertion.

## Notes
- Rows are located by `[data-test=list-row]`.
- The `with no rows` tests reset `vuetify.locale.current.value` to `'en'` in `afterEach`.
- The no-data test uses Italian because the old default, "No data available", equals Vuetify's English text, so English could not tell the two apart.
- The slot-based test mounts `DataTable` directly instead of using `mountTable`, since it needs `slots`.
