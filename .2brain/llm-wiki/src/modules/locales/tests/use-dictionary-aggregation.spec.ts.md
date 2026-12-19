---
source: src/modules/locales/tests/use-dictionary-aggregation.spec.ts
<<<<<<< HEAD
source_sha256: 7350ba8d0ec5fc7998479c749a1f357e696117d8c34f9e635da64e0737561c91
context_sha256: 5490e1c8f058a5740c9793d54f2d0ac83d8ad4caed447826b5a6d012a00ce143
generated_at: 2026-12-14T11:30:09.792786+00:00
=======
generated_at: 2026-12-19T06:19:47.530784+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/use-dictionary-aggregation.spec.ts

## Purpose
<<<<<<< HEAD
Vitest spec for the `useDictionaryAggregation` composable. It drives the composable against a faked `useLocalesStore` instead of a mocked transport. `fetchBundledDictionary` uses `import.meta.glob` rather than `orvalMutator`, so faking the store's fetches is the one boundary that avoids mocking two unrelated loaders.

## Key elements
- **Fixtures**: `OWN_APP` (`'demo-fe'`), `BACKEND_APP` (`'demo-be'`), and the `capabilities` and `apps` refs. `capabilities` holds one dynamic language (`en`) and one static-only language. `apps` holds the frontend and backend apps. The `entry()` helper builds a `LocaleEntry`.
- **Per-test answers**: `entriesAnswer`, `apiBaselineAnswer` and `appBaselineAnswer` are plain variables the mocked fetches resolve with. `fetchEntries` is a swappable function that tests use to hold a read in flight.
- **Store mock**: a `vi.mock` of the locales store module fakes `useLocalesStore` with `ownApp`, `capabilities`, `apps`, `loading`, and the fetches `fetchApps`, `fetchLanguages`, `fetchAllEntries`, `fetchApiDictionary` and `fetchBundledDictionary`.
- **Locale-overrides mock**: a `vi.mock` of the infrastructure locale-overrides module replaces `refreshRunningLocale` with `refreshRunningLocaleMock`.
- **`beforeEach`**: installs a fresh Pinia and resets the answers and `fetchEntries`.
- **Test coverage**:
  - Cell state is `entry`, `baseline` or `missing`.
  - A backend app reads the API baseline. A third-party app gets no baseline.
  - `allKeys` is the union of entry, baseline and pending keys. `resetPendingKeys` clears only pending keys.
  - `missingByTag` and `languages` skip static-only languages.
  - `hasBaseline` is true for the own app and the backend app, and false for others.
  - `afterWrite` asks for `refreshRunningLocale`.
  - `putEntry` adds a row or replaces one with the same id. `dropEntry` removes a row.
  - A stale column read that resolves after a write is ignored, and the next load is accepted.

## Relationships
- Tests `src/modules/locales/composables/use-dictionary-aggregation.ts`, the unit under test.
- Imports `LocaleAppKind` from `@api` and the `LocaleEntry` type from `@types`.
- The comments say the bundle-plus-overrides merge pipeline is proved by a separate locale-overrides spec, not here.
- The other graph neighbors (the cross-cutting specs, audit/mutation/pairing scripts, e2e support files, and `use-dictionary-cell-editor.ts`) are not referenced in this file. They are presumably tooling that scans spec files by path or shape.

## Notes
- Every test returns its promise chain instead of using `async/await`.
- The `afterWrite` test only checks that a refresh was requested. It does not check what the refresh does.
- The stale-read test uses `Promise.withResolvers` to hold a read in flight. It then confirms that a `putEntry` made in the meantime wins, and that a later `loadLanguage` is still applied.
- `refreshRunningLocaleMock` is never reset between tests, so its call history carries over.
=======
Vitest unit spec for the `useDictionaryAggregation` composable. It fakes `useLocalesStore` directly instead of mocking a transport. The file's header explains why. `fetchBundledDictionary` goes through `import.meta.glob`, not `orvalMutator`, so faking the store's fetches is the one boundary that avoids mocking two unrelated loaders.

## Key elements
- **Fixtures**: `OWN_APP` (`'demo-fe'`), `BACKEND_APP` (`'demo-be'`), and the `capabilities` ref. The manifest has one dynamic language (`en`) and one static-only language. The `apps` ref holds a frontend app and a backend app. `entry(key, value)` builds a `LocaleEntry`.
- **Per-test answers**: `entriesAnswer`, `apiBaselineAnswer` and `appBaselineAnswer` are reassigned in each test. `fetchEntries` can be swapped to hold a read in flight.
- **Store mock**: `vi.mock('../store.ts')` returns a fake store with `ownApp`, `capabilities`, `apps`, `loading`, and mocked `fetchApps`, `fetchLanguages`, `fetchAllEntries`, `fetchApiDictionary` and `fetchBundledDictionary`.
- **Refresh mock**: `vi.mock('@/infrastructure/locale-overrides.ts')` replaces `refreshRunningLocale` with `refreshRunningLocaleMock`.
- **`beforeEach`**: installs a fresh Pinia and resets the answers.
- **Test cases**:
  - **Cell state**: `cellState` reads `entry`, `baseline` or `missing`.
  - **Baseline source**: the backend app uses the API baseline. A third-party app gets no baseline. `hasBaseline` is true only for the own app and the backend app.
  - **Keys**: `allKeys` is the union of entry, baseline and pending keys. `resetPendingKeys` clears only the pending ones.
  - **Counts**: `missingByTag` counts per writable language and skips static-only languages. `languages` lists only `en`.
  - **Writes**: `afterWrite` asks for `refreshRunningLocale`. `putEntry` adds a row or replaces one with the same id. `dropEntry` removes an entry.
  - **Stale reads**: a column read that starts before a write and resolves after it is ignored. The next `loadLanguage` is accepted.

## Relationships
- Exercises `src/modules/locales/composables/use-dictionary-aggregation.ts`, imported as `useDictionaryAggregation`.
- Replaces the locales store and the running-locale refresh with mocks. Neither is a listed graph neighbor.
- Imports `LocaleAppKind` from `@api` and the `LocaleEntry` type from `@types`.
- The override pipeline (bundle plus overrides, merged) is tested elsewhere. This spec only checks that a refresh is requested.
- Most of the other listed neighbors are repo-wide scripts, cross-cutting specs and test-support files. The file itself shows no direct interaction with them.

## Notes
- Tests return promise chains instead of using `async`/`await`.
- `Promise.withResolvers` drives the stale-read test.
- `allKeys` ordering is asserted with `toEqual` in the tests. In the "unions" and "putEntry" cases the expected order is alphabetical, which matches the fixture key names.
>>>>>>> core
