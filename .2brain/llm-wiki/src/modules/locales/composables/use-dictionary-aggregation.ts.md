---
source: src/modules/locales/composables/use-dictionary-aggregation.ts
generated_at: 2026-12-14T11:23:40.747603+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/composables/use-dictionary-aggregation.ts

## Purpose
A Vue composable that owns the dictionary board's read model. It merges three sources into per-cell lookups: stored entries, the API's deployed baseline, and this build's bundled baseline. A fourth input, "pending" keys added on the page but not yet saved, also feeds the merge. The board and the cell editor read through it instead of touching the sources directly, so each cell has one answer to "what is this cell".

## Key elements
- **`useDictionaryAggregation(app: Ref<string>)`** is the only export. The caller owns `app`. Switching it is a page-level action, and this composable does not handle its side effects (page reset, drafts).
- **Derived state**
  - `appKind` is the selected app's kind, defaulting to `LocaleAppKind.frontend`.
  - `hasBaseline` is true when the app is `localesStore.ownApp` or a backend app.
  - `languages` is the capabilities whose `source !== 'static'`, meaning languages that have a dynamic record to write to.
  - `appOptions` is the options for the app select, titled `label (id)`.
- **Per-cell lookups**
  - `entryAt(tag, key)` returns the stored entry for the shown app.
  - `baselineAt(tag, key)` returns the baseline text. The baseline is the bundled one for the own app, the API one for a backend app, and empty otherwise.
  - `isMissing(tag, key)` is true when a cell has neither an entry nor a baseline.
  - `cellState(tag, key)` returns `'entry' | 'baseline' | 'missing'`.
- **Aggregates**
  - `allKeys` is the sorted union of pending keys, entry keys and baseline keys across languages.
  - `missingByTag` is the per-language count of missing keys.
- **Loading**
  - `loadBoard()` fetches apps and languages, then loads every writable language column. On failure it sets `loadFailed` and toasts through `notifyErrorMessages`.
  - `loadLanguage(tag)` fetches entries, the API dictionary and the bundled dictionary for one language.
- **Local writes**
  - `putEntry(tag, entry)` upserts an entry by id.
  - `dropEntry(tag, id)` removes an entry.
  - `afterWrite(tag)` reloads the column, refetches the languages manifest and calls `refreshRunningLocale(tag)`.
- **Pending keys**
  - `addPendingKey(key)` records a key added on the page.
  - `resetPendingKeys()` clears all pending keys.
- It also returns `loading` from the store and the `loadFailed` ref.

## Relationships
- **`src/modules/locales/store.ts`** (`useLocalesStore`) supplies `capabilities`, `apps`, `loading`, `ownApp` and the fetchers `fetchApps`, `fetchLanguages`, `fetchAllEntries`, `fetchApiDictionary` and `fetchBundledDictionary`.
- **`src/modules/locales/views/LocalesDictionary.vue`** is the board view that consumes this composable. It passes the `app` ref and uses the returned lookups and loaders.
- **`src/infrastructure/utils/logger.ts`** is listed as a graph neighbor, but this file contains no direct use of it.
- **`src/modules/locales/index.ts`** (module barrel) and **`src/modules/locales/tests/use-dictionary-aggregation.spec.ts`** are neighbors, covering module wiring and tests. **`tests/cross-cutting/module-map.spec.ts`** is a cross-cutting module-structure test. Neither is exercised by anything in this file's contents.
- Other imports, which are not graph neighbors: `refreshRunningLocale` (`@/infrastructure/locale-overrides.ts`), `notifyErrorMessages` (`@/infrastructure/utils/errors.ts`), `createRequestTickets` (`@/infrastructure/utils/request-ticket.ts`), and `useNotificationsStore` (`@guebbit/vue-toolkit`).

## Notes
- **Stale-read protection:** each language column has its own request-ticket sequence. `loadLanguage` takes a ticket and stores its result only if the ticket is still valid. `putEntry` and `dropEntry` reset the tickets, so a slower read that started before a write cannot overwrite the newer local state.
- **Entry scope:** `entriesByTag` holds entries for all apps. `entriesIndex` filters them to the shown app, so a key belongs to exactly one app.
- **Pending keys:** `pendingKeys` is not scoped per app inside this file. The caller must call `resetPendingKeys()` on an app switch.
- **Fetch fallback:** `loadLanguage` stores `entries ?? []` for entries only. The two baselines are stored as returned.
- **Write path:** `putEntry` and `dropEntry` update the column immediately. `afterWrite` then reloads it from the server.
