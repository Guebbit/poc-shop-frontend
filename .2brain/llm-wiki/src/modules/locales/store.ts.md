---
source: src/modules/locales/store.ts
source_sha256: 195cedcc104c02d603a75f74bf30d58dd43cd57c6117711cd69c2cbd4832cc88
context_sha256: 09cdf29c3b5328b8f2830e0b99bae0ccf5064f9795495552d59348487354a1eb
generated_at: 2026-12-14T11:25:51.591371+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/store.ts

## Purpose
Pinia store (`useLocalesStore`, id `'locales'`) for the translation admin surface. It has two halves behind one `defineStore` setup function: **languages** (the manifest, or one language, written through explicit wrappers that fold the API's answer into the local list) and **one language's entries** (a toolkit-driven paginated CRUD resource built with `useStructureCrudApi`).

## Key elements
- `useLocalesStore`: the store export.
- `LocaleEntriesFilters` (`tag`, `text`, `app`): search criteria for entries. `tag` sits inside the filters on purpose, because the toolkit keys its search cache on the filters object. A separate ref would let two languages with the same text filter serve each other's cached pages.
- `fetchApiDictionary(tag)`: reads the API's deployed dictionary for a language and flattens it to dotted keys. It resolves to `{}` on any error, such as a 404 for a dynamic-only language.
- `fetchBundledDictionary(tag)`: flattens this frontend's bundled dictionary, via `loadBundledDictionary`.
- `listEntriesOf(tag, app, query)`: calls `listAppLocaleEntries` when an app is given and `listLocaleEntries` otherwise, because the API keeps the app in the path.
- `refreshDictionaryTag(tag)`: reads page 1 with `pageSize: 1` of the all-apps list, to hold that list's current `ETag` for an import's `If-Match`.
- `resolveAfterTagRefresh(tag, result)`: refreshes the tag after an entry write, then resolves with the write's result even if the refresh fails.
- Entries half, from `useStructureCrudApi` with a custom `search` and `{ resourceKey: 'locales', queryClient: sharedQueryClient }`:
  - It exposes `filters`, `loading`, `isLoading`, `pageCurrent`, `pageSize`, `pageItemList` and `watchSearchEntries`.
  - Entries page total comes from `entriesPageTotal`.
  - `addRecord`, `deleteTarget` and `fetchAny` also come from the toolkit.
- `invalidateEntrySearches()`: invalidates `[resourceKey, 'search']` by key prefix. It is needed because `addRecord` and bulk imports write straight to the cache and skip automatic invalidation.
- Languages and apps state:
  - `capabilities`: `Language[]`.
  - `apps`: `LocaleAppDescriptor[]`.
  - `defaultLocale` and `fallbackLocale`: both come from the manifest.
  - `ownApp`: this build's app id, from `localeApp()`.
  - `backendApp`: computed from the registry entry whose kind is `LocaleAppKind.backend`.
  - `appLabel(id)`: falls back to the id itself.
- Language operations:
  - `fetchApps`: loads the app registry.
  - `fetchLanguages`: loads the manifest.
  - `fetchLanguage(tag)`: loads one language.
  - `createLanguage`: registers a new language.
  - `upsertLanguage`: replaces the row with the same tag and keeps the list sorted by tag.
  - Edit, activate and deactivate wrappers also exist (`updateLocale`, `activateLocale` and `deactivateLocale` are imported), but they fall in the part of the file not shown here.

## Relationships
- `src/modules/locales/dictionaries.ts`: supplies `flattenDictionary` and the `DictionaryRow` type.
- `@/i18n`, `@api` and `@types`: supply `loadBundledDictionary`, all the locale endpoints and the types.
- `@guebbit/vue-toolkit`: supplies `useStructureCrudApi`.
- Views and composables in `src/modules/locales`:
  - The listed views (`LocalesList`, `LocalesDictionary`, `LocaleEntries`, `EntityTranslations`) and the composables `use-dictionary-aggregation` and `use-dictionary-cell-editor` are neighbors of this store.
  - `LocaleEntries.vue` owns `applyLiveOverrides`, which reloads the running app's dictionaries after an edit.
- `src/modules/locales/index.ts`, `src/kernel/registry.ts`, `tests/cross-cutting/module-map.spec.ts`, `scripts/lighthouse/evaluate.ts` and the spec files in `src/modules/locales/tests/` (including `store.spec.ts`) are also neighbors.
  - The visible portion does not show how they use the store.

## Notes
- The store deliberately never touches the running app's dictionaries. A store that reached into `i18n` would couple every import of this module to boot order.
- Entry writes are explicit wrappers rather than the generic `createOne` family, because each operation needs the language tag as well as the row id.
- Search pages are invalidated rather than patched locally, because the entries cache holds every language visited in the session. Individual language writes are folded straight into `capabilities` with no refetch.
- A failed tag refresh after a write does not reject. A rejection would make a retry of the write collide (409). A stale tag only costs a 412, which "Reload latest" fixes.
