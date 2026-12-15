---
source: src/modules/locales/views/LocaleEntries.vue
generated_at: 2026-12-14T11:31:14.470740+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/views/LocaleEntries.vue

## Purpose
Route view for `/locales/:tag`. It shows one language's translation entries as a paginated, searchable table with inline value editing. It also supports adding entries and importing them. Every successful write refreshes the running app's own dictionary for that language, so an admin sees their edit without reloading.

## Key elements
- **Named component block**: a plain `<script>` block sets `name: 'LocaleEntriesPage'`, which `<script setup>` can't declare. Devtools and `<KeepAlive>` use it.
- **`tag`**: a computed from `route.params.tag`. A watcher on it resets the page to 1, clears `drafts` and the `rows` map, and re-runs the search. A second watcher fetches that language through `localesStore.fetchLanguage`.
- **Store slice** (`storeToRefs(useLocalesStore())`): `capabilities`, `apps`, `filters`, `pageItemList`, `pageCurrent`, `entriesPageTotal` and `loading`. The tag is written into `filters.tag` so the search cache keys on it.
- **`capability`**: this language's manifest row, used for the header.
- **`historyTo`** (`useHistoryLink`): a link to the audit log filtered on this language.
- **`search` / `searchError`**: from `localesStore.watchSearchEntries`, which toasts failures through `notifyErrorMessages`.
- **`loadFailed`**: true when the search failed and no rows are showing. The page then says so instead of "no entries yet".
- **`appFilterOptions` / `appChoice`**: the app select. It uses `''` (`ANY_APP`) as the "every app" value on screen and `undefined` (no filter) in the store.
- **`useListUrlState`** (`syncUrl`): keeps the `text` and `app` filters and the page in the URL. `handleSearch` resets to page 1, syncs the URL and searches.
- **`entryFormOpen` / `entryDialog` / `handleAdd`**: the add-entry flow. On success it closes the dialog, toasts, then runs `search(true)` and `refreshRunningLocale(tag)` together. A server error that names a field goes to the dialog's `applyServerErrors`. Anything else goes to `reportAddError`, which blocks the dialog in place.
- **`importOpen`** and its `useBlockingError` state: the state for `EntriesImportDialog`.
- **`drafts`, `rows`, `savedRows`**: the local per-row edit drafts, the last known version of each row typed into, and the ids whose last save just landed (they get a check mark).
- **`saves`** (`useCellSaves`): serializes writes to one row at a time.
- **`session`**: the session store. A forced sign-out is not a leave the person chose, so it never asks.
- **`tableHeaders`**: localized columns: app, key, value (40% width), updatedAt, and a synthetic `actions` column rendered through a slot.
- **`rowActionError`** (`useBlockingError`): one alert above the table for inline edit and delete failures.
- **`rowActionSize`** (`useTouchFriendlySize`): a larger row-action button size below the `sm` breakpoint.
- **`onAmbientError`** (`useAmbientError`): toasts failures from background reads.

## Relationships
- **`src/modules/locales/store.ts`**: `useLocalesStore` supplies the state and the `watchSearchEntries`, `fetchLanguage`, `fetchApps` and `addEntry` actions.
- **`src/modules/locales/dictionaries.ts`**: `expandEntries` and the `DictionaryRow` type are imported.
- **`src/modules/locales/composables/use-cell-saves.ts`**: per-row write serialization.
- **`src/modules/locales/components/EntryFormDialog.vue`** and **`src/modules/locales/components/EntriesImportDialog.vue`**: the add and import dialogs the view hosts.
- **`src/infrastructure/utils/logger.ts`**: a graph neighbor. The visible part of the file doesn't show how it's used.
- **`src/kernel/registry.ts`**: a graph neighbor. The visible part of the file doesn't show how it's used.
- **`src/modules/inventory/views/PreordersBoard.vue`**: a graph neighbor. The visible part of the file doesn't show how it's used.
- **Specs** in `src/modules/locales/tests/`: `confirm-once.spec.ts`, `locale-entries-history.spec.ts`, `locale-entries-url.spec.ts` and `locale-entries-view.spec.ts` cover this view.

## Notes
- Keys are shown disabled because the key is the row's identity. Changing one would be a delete plus an add, which the API refuses.
- `useListUrlState` must run before the tag is written into `filters`, because a URL link that names a filter replaces the whole filter object.
- The app select uses an empty string instead of `undefined` for "every app". Vuetify treats an item with no value as "use the title", and the page was sending the title to the API.
- Add-dialog and import-dialog errors are cleared when the dialog reopens, so a failure from a canceled attempt doesn't greet the next open.
- List-search failures are toasts (ambient errors). Row write failures use a single inline alert above the table.
- `refreshRunningLocale` (from `@/infrastructure/locale-overrides.ts`) re-merges the language into the running app after writes.
