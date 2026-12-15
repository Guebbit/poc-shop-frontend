---
source: src/modules/locales/views/LocalesDictionary.vue
source_sha256: dad26e6d2bb43c706c03723e46fa3c9dac161a9fb1df1415e8b68ff14873973f
context_sha256: bf9c57a1912f64cc4fc4ce03fff9e5f7a2f871e5283b7b6a79f98a6f2340f879
generated_at: 2026-12-14T11:31:39.280760+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/views/LocalesDictionary.vue

## Purpose
Route view (component name `LocalesDictionaryPage`) that shows the dictionary board. Every key is a row and every language is a column, with one editable cell for each pair. The view itself owns only filtering, client-side pagination, the "add key" flow and the create-language dialog. Reading the data and writing cells are delegated to two composables.

A cell is in one of three states:
- **entry**: a stored override, shown as the field's value.
- **baseline**: bundled or deployed text that nobody has overridden, shown as a marked placeholder.
- **missing**: neither of the above.

Writing a cell creates, edits or removes an entry. Nothing on this page writes a baseline.

## Key elements
- **`app`** (ref): which app's dictionary is displayed. It defaults to `localesStore.ownApp` and is passed into both composables.
- **`useDictionaryAggregation(app)`**: supplies the board's read model. It exposes `loading`, `languages`, `allKeys`, `appOptions`, `entryAt`, `baselineAt`, `isMissing`, `cellState`, `missingByTag`, `loadBoard`, `loadLanguage`, `putEntry`, `dropEntry`, `afterWrite`, `addPendingKey` and `resetPendingKeys`.
- **`useDictionaryCellEditor(...)`**: handles per-cell editing. It exposes `drafts`, `savedCells`, `cellErrors`, `boardElement`, `cellId`, the cell and board event handlers (`handleCellBlur`, `handleCellClear`, `handleCellEnter`, `handleCellInput`, `handleBoardFocusin`), `cellLabel`, `hasUnsaved` and `commitFocused`.
- **`useLeaveGuard(hasUnsaved, () => session.isAuth, commitFocused)`**: saves the focused cell when the user navigates away. It asks for confirmation only about text that nothing is saving.
- **Filtering state**: `filterText` holds the raw input and `appliedFilter` is the value the board is drawn from. `incompleteOnly` limits the board to keys that at least one language is missing.
- **`filteredKeys`** (computed): filters `allKeys` by the incomplete-only toggle and by a case-insensitive text match. The text is matched against the key and against each language's entry value or baseline.
- **Paging**:
  - `PAGE_SIZE = 25`.
  - `pageTotal` is always at least 1.
  - `pageRows` slices the filtered keys into `{ key }` row objects.
  - `pageCurrent` holds the current page.
- **`tableHeaders`** (computed): a pinned key column fixed to `KEY_COLUMN_WIDTH` (`12rem`), plus one synthetic column per language titled `nativeName (tag)`.
- **`CELL_STATE_PROPS`, `CELL_STATE_ICONS`, `cellFieldProps(tag, key)`**: map a cell's state to Vuetify props.
  - Baseline cells get a filled variant.
  - Missing cells get an error base colour.
  - Only entry cells are clearable.
  - Baseline and missing cells carry an icon, so the state is not shown by colour alone.
- **`BASELINE_PLACEHOLDER_CLASS`**: keeps the baseline placeholder at medium emphasis instead of Vuetify's disabled opacity, for contrast.
- **Debounced filter**:
  - `applyFilter` copies `filterText` to `appliedFilter` and resets to page 1.
  - `applyFilterSoon` is a lodash `debounce` of `applyFilter` with `FILTER_DEBOUNCE_MS = 250`, driven by a watch on `filterText`.
  - `handleSearch` cancels the pending debounce and applies the filter immediately.
  - The debounce is cancelled in `onBeforeUnmount`.
- **Create-language dialog state**: `languageFormOpen`, a `languageDialog` ref exposing `applyServerErrors`, and `useBlockingError()` (`createLanguageError`, `reportCreateLanguageError`, `clearCreateLanguageError`). A watch clears a stale error each time the dialog opens.
- **`newKey`**: draft for the "add key" field. The visible code only shows that adding a key writes nothing, because a key exists only once a cell is filled.

## Relationships
- **`src/modules/locales/composables/use-dictionary-aggregation.ts`** supplies the three-source read model (entries, the API baseline, the bundled baseline, and keys added but not yet saved) and the entry write helpers.
- **`src/modules/locales/composables/use-dictionary-cell-editor.ts`** takes `app`, `entryAt`, `baselineAt`, `afterWrite`, `putEntry` and `dropEntry` from the aggregation composable. It returns the draft and commit logic that the leave guard and the board's event handlers use.
- **`src/modules/locales/store.ts`** (`useLocalesStore`) is held whole and provides `ownApp`.
- **`src/modules/locales/components/LanguageFormDialog.vue`** is the create-language dialog. It is imported here and referenced through `languageDialog` for server field errors.
- **`src/infrastructure/utils/logger.ts`** is a graph neighbor, but the visible part of this file contains no logger import or usage.
- **`src/modules/locales/tests/locales-dictionary-view.spec.ts`** is the view's test spec.
- **Shared UI and infrastructure** the view also uses: `DataTable`, `ListPagination`, `ListEmptyState`, `InlineErrorAlert`, `useNotificationsStore` (toasts), `useSessionStore`, `useLeaveGuard`, `useBlockingError`, `routerLinkI18n`, `fieldErrorProps` and vue-i18n.

## Notes
- The file has two `<script>` blocks. The plain one only sets the component `name`, because `<script setup>` cannot declare one.
- Filtering is client-side only. The code comments say a whole language is a few hundred rows, and that the board reuses the export's per-language read instead of using a matrix endpoint.
- `filterText` and `appliedFilter` are kept separate on purpose. Filtering on every keystroke makes the input stutter, so the board follows a debounced copy.
- A language the build does not bundle has no baseline in this frontend's app, so all of its cells show as missing until translated.
