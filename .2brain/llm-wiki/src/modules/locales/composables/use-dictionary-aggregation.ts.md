---
source: src/modules/locales/composables/use-dictionary-aggregation.ts
generated_at: 2026-12-19T11:27:02.286642+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/composables/use-dictionary-aggregation.ts

## Purpose
A Vue composable that owns the dictionary board's read model. It merges four sources into per-cell lookups: stored entries, the API's deployed baseline, this build's bundled baseline, and page-local pending keys. The board and the cell editor read through it instead of touching the sources directly, so "what is this cell" has one answer.

## Key elements
- `useDictionaryAggregation(app: Ref<string>)`: the only export. The caller owns `app`. Switching it is a page-level action with its own side effects (current page, drafts), which this composable doesn't handle.
- **Derived state**
  - `appKind`: the kind of the shown app. It defaults to `LocaleAppKind.frontend` when the app isn't in the registry.
  - `hasBaseline`: true for the store's `ownApp` or for backend apps.
  - `languages`: capabilities whose `source !== 'static'`. These are the writable columns.
  - `appOptions`: options for the app select, titled `label (id)`.
  - `allKeys`: the sorted union of pending keys, entry keys and baseline keys for the shown app.
  - `missingByTag`: per language, the number of keys with neither an entry nor a baseline.
- **Cell lookups**
  - `entryAt(tag, key)` returns the stored entry, if any.
  - `baselineAt(tag, key)` returns the baseline text, if any.
  - `isMissing(tag, key)` is true when both are absent.
  - `cellState(tag, key)` returns `'entry' | 'baseline' | 'missing'`. An entry takes precedence over a baseline.
- **Loading**
  - `loadBoard()` fetches apps and languages, then loads every writable language's column. Failures are toasted via `notifyErrorMessages` and set `loadFailed`.
  - `loadLanguage(tag)` reloads one column: entries, the API dictionary and the bundled dictionary.
- **Local writes**
  - `putEntry(tag, entry)` upserts an entry by id.
  - `dropEntry(tag, id)` removes an entry by id.
  - `afterWrite(tag)` reloads the column and the languages manifest, and calls `refreshRunningLocale(tag)`.
- **Pending keys**: `addPendingKey` and `resetPendingKeys`.
- `loading` is re-exposed from the store.

## Relationships
- `src/modules/locales/store.ts`: uses `useLocalesStore`. It reads `capabilities`, `apps`, `loading` and `ownApp`, and calls `fetchApps`, `fetchLanguages`, `fetchAllEntries`, `fetchApiDictionary` and `fetchBundledDictionary`.
- `src/modules/locales/views/LocalesDictionary.vue`: the board view that consumes this composable. The module doc names the board and cell editor as the readers. That the view is the consumer is inferred from the graph, not shown in this file.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts`: the spec for this composable (inferred from its name and the graph).
- `src/modules/locales/index.ts` and `tests/cross-cutting/module-map.spec.ts` are graph neighbors. This file doesn't use either directly.
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file doesn't import a logger.
- Other imports, not listed as graph neighbors: `@/infrastructure/locale-overrides.ts`, `@/infrastructure/utils/errors.ts`, `@/infrastructure/utils/request-ticket.ts`, `@guebbit/vue-toolkit` (notifications) and `@api` (`LocaleAppKind`).

## Notes
- Baseline selection: the own app uses the bundled baselines, and backend apps use the API baselines. Any other app gets no baseline (`{}`).
- Stale-read protection: each language column has its own request tickets (`createRequestTickets`). `loadLanguage` stores its result only if its claim is still valid. `putEntry` and `dropEntry` call `reset()` on the column's tickets, which invalidates in-flight reads. A slow old read therefore can't overwrite newer rows or a local write.
- `entriesByTag` holds entries for all apps. `entriesIndex` filters them to the shown app.
- Pending keys are never cleared automatically. The caller must call `resetPendingKeys` on an app switch.
- `loadBoard` clears `loadFailed` when it starts. The `catch` in `loadBoard` swallows the error after toasting, so the returned promise doesn't reject.
