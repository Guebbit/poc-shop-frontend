---
source: src/modules/notes/tests/notes-list-view.spec.ts
source_sha256: 4e2155e1adef3038f68d8a6b2ae8488748fad493629fb08b75fa191a38fc5646
context_sha256: ef69f28657fdb0fd1fc079cedd67a33e08267f040c08f71219ce9e4b2a824a02
generated_at: 2026-12-14T11:36:55.254324+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/notes-list-view.spec.ts

## Purpose
Vitest spec for the `NotesList` page, checking that sorting is done on the server. It also checks how a failed load is shown. Only the `listNotes` API call is mocked. The real Pinia store, search logic, router and page run together, and the tests assert on the request that goes out.

## Key elements
- **`vi.mock('@api', ...)`**: keeps the real `@api` exports and replaces only `listNotes` with `vi.fn()`.
- **`router`**: a memory-history router. It has a `/:locale` route rendering `RouterView`, with children from `collectModuleRoutes(enabledModules)`.
- **`mountList()`**: mounts `NotesList` with the router, Vuetify and i18n plugins, then awaits `flushPromises()` so the first search lands.
- **`beforeEach`**:
  - Clears local and session storage.
  - Sets a fresh active Pinia.
  - Clears mocks.
  - Makes `listNotes` resolve with an empty page. The response is built with `contractResponse(schemas.ListNotesResponse, ...)` and cast with `asStub`.
  - Loads the `en` locale and navigates to `/en/notes`.
- **"sorting on the server" tests**:
  - Clicking the `Title` header calls `listNotes` with `sort: ['title']` and `page: 1`. That header gets the `v-data-table__th--sortable` class and the `Owner` header does not.
  - The first `listNotes` call has no `sort` before the user picks one.
- **"a failed load" test**: when `listNotes` rejects, the table shows "Couldn't load this list. Try again." and does not show "No data available".

## Relationships
- **`src/modules/notes/views/NotesList.vue`**: the component under test, mounted directly.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at import time, before the mock and the router are set up.
- **`tests/support/stub.ts`**: `asStub` casts the fixture to the return type of `listNotes`.
- **`tests/support/unit/orval-fixture-schema.ts`**: `contractResponse` builds a response that matches the `ListNotesResponse` schema from `@api/schemas`.
- Also uses `@/i18n` (`i18n`, `loadLocale`), `@/ui/vuetify`, `@/kernel/registry` (`collectModuleRoutes`) and `@/modules` (`enabledModules`).

## Notes
- The tests find header cells by their visible text (`th` containing "Title" or "Owner"), so they depend on the English locale and column labels.
- The spec shows that columns not named in the contract's `NoteSort` are inert. `Owner` is the example the test uses.
