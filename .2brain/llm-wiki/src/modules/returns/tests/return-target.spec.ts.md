---
source: src/modules/returns/tests/return-target.spec.ts
source_sha256: b53af7c897855f99d72436eae4a33d6678ead7f8ddbf0f4cb32426fa3fd83e12
context_sha256: d4ea54d29fd0bd06ab7151588bf67d96d4b3d17d1cccab1b5e42c44c15926b56
generated_at: 2026-12-14T12:38:50.005922+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/return-target.spec.ts

## Purpose
A Vitest component test for the `ReturnTarget` view when it opens over a row seeded from the returns list. A list item has no `lines`, so the test checks that only the summary shows until the full record arrives. The lines block and the staff moves (e.g. approve) appear only after that record lands.

## Key elements
- **`wireModulesIntoCore()`**: called at module load to wire the modules into the core.
- **`listedRow`**: an `aReturnListItem` with `approve` and `decline` actions set to true. The mocked `GET /returns` answers with it.
- **`answerDetail`**: a function that the mock assigns when `GET /returns/r1` is requested. That request stays pending until the test calls it with a body, which settles it.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator`.
  - `/returns` resolves at once with a paged list containing `listedRow`.
  - Any other URL returns a held promise.
  - Both responses go through `parseOrvalFixture`.
- **`vi.mock('vue-router')`**: stubs `useRoute` and `useRouter` with an empty query, no routes, and no-op `push` and `replace`.
- **`beforeEach`**: sets a fresh Pinia, clears mocks, and loads the `en` locale.
- **Test `ReturnTarget over a list-seeded row`**:
  1. Seeds the store with `watchSearchReturns({ partial: true }).search()`.
  2. Mounts `ReturnTarget` with `id: 'r1'`, using the Vuetify and i18n plugins.
  3. Asserts that `orvalMutator` was called twice. The status element exists, and there are no line or approve elements. The text does not contain `postage-undefined`.
  4. Calls `answerDetail(aReturn({...}))` with approve and decline enabled.
  5. Asserts that one `return-line` and the approve control now render.

## Relationships
- `src/modules/returns/views/ReturnTarget.vue`: the component under test.
- `src/modules/returns/store.ts`: `useReturnsStore().watchSearchReturns` seeds the cache with list items.
- `src/modules/returns/tests/return-fixtures.ts`: supplies `aReturn` (the full record) and `aReturnListItem` (the list row).
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates the mocked HTTP bodies against the schema for the given method and URL.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` sets up module wiring before the tests run.

## Notes
- Both `GET /returns` and `GET /returns/r1` are mocked in one function. Branching on `config.url === '/returns'` separates them.
- The test controls timing by leaving the detail request unresolved and then settling it manually. This lets it check the intermediate "list-only" state.
- It selects elements through `data-test` attributes.
