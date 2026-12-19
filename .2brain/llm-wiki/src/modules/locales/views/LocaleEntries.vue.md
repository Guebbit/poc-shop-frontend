---
source: src/modules/locales/views/LocaleEntries.vue
source_sha256: 1e6a5e1e1635a2d5f910da1c0a0709a6f045e6791ee9d8b29419700aa67227b7
context_sha256: 3dd6eb99a85ab2ee446764558cf9ddb90435c0d37e6d9cb7a9424d9df4cb9a3a
generated_at: 2026-12-19T11:29:39.341657+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/views/LocaleEntries.vue

## Purpose
Route view for `/locales/:tag`. It shows one language's translation entries as a paginated, searchable table with inline editing. It also lets the user add and import entries. After each successful write it refreshes the running app's own dictionary for that language, so an edit shows up without a reload.

## Key elements
- **Named component block**: a plain `<script>` block sets `name: 'LocaleEntriesPage'`. `<script setup>` can't declare a name, so this gives devtools and `<KeepAlive>` a stable one.
- **`tag`**: computed from `route.params.tag`. It is seeded into `filters.value.tag` so the search cache keys on it. A watch on `tag` updates the filter, resets `pageCurrent` to 1, clears `drafts` and `rows`, and re-runs `search()`.
- **`capability`**: this language's manifest row, found in `capabilities`, used for the header.
- **`historyTo`**: from `useHistoryLink(tag)`. It links to the audit log filtered on this language. It is hidden without `read:AuditLog` or on builds with no audit log.
- **Filters**:
  - `appFilterOptions` offers an "every app" choice (`ANY_APP = ''`) plus the app registry. The choice is a real empty string, because Vuetify treats an item with no value as "use the title".
  - `appChoice` maps that sentinel to `undefined` (no filter) in the store.
  - `handleSearch` resets to page 1, calls `syncUrl()` and runs `search()`.
- **`useListUrlState`**: keeps the text and app filters and the page in the URL. It is called before the tag is written into the filters, because a link that names a filter replaces the whole filter object.
- **`localesStore.watchSearchEntries`**: returns `search` and `searchError`. Its `onError` toasts through `notifyErrorMessages`. `loadFailed` is true when the search failed, nothing is loading and there are no rows, so the page can show a failure instead of "no entries yet".
- **`handleAdd`**: calls `localesStore.addEntry(tag, app, entry)`. On success it closes the dialog, toasts, and runs `search(true)` together with `refreshRunningLocale(tag)`. On failure it calls the dialog's `applyServerErrors`, which maps a field error (for example a duplicate key) onto the form. Anything unmapped goes to `reportAddError`.
- **`useBlockingError` instances**: one for the add dialog, one for the import dialog (which also exposes `type`) and one for row writes (`rowActionError`). The add and import errors are cleared whenever their dialog opens. Row writes, inline value edits and confirmed deletes alike, share one alert above the table.
- **`drafts`, `rows`, `savedRows`, `saves`**:
  - `drafts` holds the local draft per row id, so a blur can tell "changed" from "clicked through".
  - `rows` is a non-reactive `Map` of rows that were typed into, so they can still be saved after leaving the page.
  - `savedRows` drives the check mark beside a field after a save.
  - `saves` is `useCellSaves()`, which allows one write per row at a time and runs a save asked for meanwhile after it.
- **`tableHeaders`**: computed, localized columns for app, key, value (40% wide), updated-at and a synthetic `actions` column.
- **`rowActionSize`**: from `useTouchFriendlySize`. It uses `small` on desktop and a larger size below `sm` for touch targets.
- **Other imports**: `useSessionStore` (a forced sign-out is not a leave the person chose, so it never asks), `useLeaveGuard`, `useDialogStore`, `singleFlight`, `expandEntries`, `downloadBlob` and `formatDateTime`. The visible part of the file does not show how these are used.

## Relationships
- **`src/modules/locales/store.ts`**: `useLocalesStore` supplies state (`capabilities`, `apps`, `filters`, `pageItemList`, `pageCurrent`, `entriesPageTotal`, `loading`) and the actions `watchSearchEntries`, `addEntry`, `fetchLanguage` and `fetchApps`.
- **`src/modules/locales/components/EntryFormDialog.vue`**: the add-entry dialog. The view reaches its `applyServerErrors` through a ref and shows blocking errors in its `error` slot.
- **`src/modules/locales/components/EntriesImportDialog.vue`**: the import dialog, with its own blocking-error state.
- **`src/modules/locales/composables/use-cell-saves.ts`**: serializes per-row writes.
- **`src/modules/locales/dictionaries.ts`**: supplies `expandEntries` and the `DictionaryRow` type.
- **`src/infrastructure/utils/logger.ts`, `src/kernel/registry.ts`, `src/modules/inventory/views/PreordersBoard.vue`**: graph neighbors, but the visible part of the file shows no direct use of them.
- **Tests** `src/modules/locales/tests/confirm-once.spec.ts`, `src/modules/locales/tests/locale-entries-history.spec.ts`, `src/modules/locales/tests/locale-entries-url.spec.ts` and `src/modules/locales/tests/locale-entries-view.spec.ts` cover this view's behavior.

## Notes
- The tag is seeded into `filters` synchronously, before the first search, so no search runs without it. An ESLint disable comment marks this line as an intentional seed that the `tag` watch keeps current.
- Keys render disabled because they are the entry's identity. Changing one would be a delete plus an add, and the API refuses that shortcut.
- A failed search keeps any rows already on screen and toasts. Only an empty page falls back to the load-failed state.
- Background reads (`fetchLanguage`, `fetchApps`) report through `useAmbientError` toasts, because they have no form to host an inline error. The list search is likewise a toast, not an inline alert.
- The component works with flat, dotted rows exactly as stored. The nested tree stays the server's concern.
