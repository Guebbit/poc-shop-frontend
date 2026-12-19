---
source: src/modules/locales/tests/use-dictionary-aggregation.spec.ts
source_sha256: 7350ba8d0ec5fc7998479c749a1f357e696117d8c34f9e635da64e0737561c91
context_sha256: 25d40410b8bba912528963543c58e23f68903b2095e774d7db95f21917b3bd98
generated_at: 2026-12-19T11:28:55.985733+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/use-dictionary-aggregation.spec.ts

## Purpose
Vitest unit tests for the `useDictionaryAggregation` composable. Instead of mocking a transport, the tests fake `useLocalesStore` directly. The reason is that `fetchBundledDictionary` goes through `import.meta.glob`, not `orvalMutator`, so faking the store's fetches avoids mocking two unrelated loaders.

## Key elements
- **Fixtures**
  - `OWN_APP` is `'demo-fe'` and `BACKEND_APP` is `'demo-be'`.
  - `capabilities` is a faked manifest with a dynamic `en` and a static-only language.
  - `apps` is a faked registry holding the frontend and backend apps.
  - `entry(key, value)` builds a `LocaleEntry`.
- **Per-test answer variables**
  - `entriesAnswer`, `apiBaselineAnswer` and `appBaselineAnswer` are reassigned per test.
  - `fetchEntries` is a swappable function, so a test can hold a read in flight.
  - `beforeEach` resets all four and sets a fresh Pinia.
- **Mocked store module** is a fake `useLocalesStore` with `ownApp`, `capabilities`, `apps`, `loading` and the fetchers `fetchApps`, `fetchLanguages`, `fetchAllEntries`, `fetchApiDictionary` and `fetchBundledDictionary`.
- **Mocked locale-overrides module** replaces `refreshRunningLocale` with `refreshRunningLocaleMock`.
- **Test cases** cover:
  - Cell state (`entry`, `baseline` or `missing`) via `cellState`, `entryAt`, `baselineAt` and `isMissing`.
  - Baseline source: the API baseline for the backend app, the bundled one for the own app, and none for third-party apps.
  - `allKeys` as the union of entry keys, baseline keys and pending keys, plus `addPendingKey` and `resetPendingKeys`.
  - `missingByTag` and `languages`, which skip static-only languages.
  - `hasBaseline` for own, backend and other apps.
  - `afterWrite` asking for `refreshRunningLocale`.
  - `putEntry` (add or replace by id) and `dropEntry`.
  - Discarding a stale column read that resolves after a write, while the next `loadLanguage` is taken.

## Relationships
- Tests `useDictionaryAggregation` from `src/modules/locales/composables/use-dictionary-aggregation.ts`.
- Imports `LocaleAppKind` from `@api` and the `LocaleEntry` type from `@types`.
- The other graph neighbors (scripts, cross-cutting specs, e2e support, `use-dictionary-cell-editor.ts`) are not imported here.

## Notes
- `refreshRunningLocale` is mocked because this spec only proves the composable asks for the refresh. The bundle-plus-overrides merge is left to `locale-overrides.spec.ts`.
- Tests return the `loadLanguage(...).then(...)` promise rather than using `async`/`await`.
- The stale-read test uses `Promise.withResolvers` to hold a read open across a `putEntry`. It expects the written value to win, and a later `loadLanguage` to replace it.
