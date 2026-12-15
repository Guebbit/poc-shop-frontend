---
source: src/modules/notes/tests/note-edit-view.spec.ts
source_sha256: 4992af6c6a981f43f12d6c00532cd0673f757f905240ff73282ac72a755292a9
context_sha256: e4cc5fac767575f411657e891d2baa5928612101619865d91b60f9c36172a554
generated_at: 2026-12-14T11:35:41.394288+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/note-edit-view.spec.ts

## Purpose
Vitest spec for the notes edit page (`NoteEdit.vue`). It mounts the real view against a real memory-history router and the real module routes. The store's network-facing actions are spied on. The suite checks that the form opens filled from the cached record, that a save sends only the changed fields, that a failed save blocks the form in place, and how the page shows the server-listed moves and permissions.

## Key elements
- **`router`**: a `createRouter` with `createMemoryHistory`. It nests `collectModuleRoutes(enabledModules)` under `/:locale` with a `RouterView`.
- **`NOTE`**: the fixture record (`ex-1`, draft). It has `actions.update` and `actions.delete` set to true and the other actions false.
- **`mountPage(record = NOTE)`**:
  - Seeds the store with `addNoteRecord` and sets `selectedNoteId`.
  - Mocks `watchNote`, `updateNote`, `setCover` and `fetchNote`.
  - Mounts `NoteEdit` with the router, Vuetify and i18n, and stubs `LayoutDefault` as a plain slot wrapper.
  - Returns `{ wrapper, update, cover, fetch }`.
- **`beforeEach`**: creates a fresh Pinia, clears `document.body`, loads the `en` locale and pushes `/en/notes/ex-1/edit`.
- **Test cases** (`describe('NoteEdit')`):
  - The form opens filled with the cached title and body.
  - A save sends only the changed title. The request is checked against the generated update-note body schema through `contractRequest`.
  - No `setCover` call is made when no image was picked.
  - An emptied title shows a validation message and sends nothing.
  - A 500 from `updateNote` shows `note-edit-form-error`.
  - There is no status field (`note-status`).
  - Only the server-listed `note-move-*` buttons render.
  - A 412 shows "Someone else changed this". Clicking `note-reload-latest` calls `fetchNote(id, { forced: true })`.
  - When `actions.update` is false, `note-read-only` shows and the `fieldset` is disabled.

## Relationships
- **`src/modules/notes/views/NoteEdit.vue`**: the component under test. The spec drives it through `data-test` selectors.
- **`src/modules/notes/store.ts`**: `useNoteStore` supplies the cache, which the spec seeds with `addNoteRecord` and `selectedNoteId`. The spec spies on `watchNote`, `updateNote`, `setCover` and `fetchNote`.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called once at module load, before the router is built.
- **`tests/support/unit/orval-fixture-schema.ts`**: `contractRequest` validates and normalises the `updateNote` payload against a generated schema imported from `@api/schemas`.
- **`tests/support/unit/fixtures.ts`**: `aProblem` builds the rejected API errors for the 500 and 412 cases.
- It also depends on `@/i18n`, `@/ui/vuetify`, `@/kernel/registry`, `@/modules`, `@api/schemas` and `@types`.

## Notes
- The cases are written as promise chains that return the promise. They do not use `async`/`await`.
- `NOTE` is the default record, but `mountPage` seeds the cache from its `record` argument. `updateNote` and `setCover` resolve with `NOTE` whatever the argument.
- The Pinia instance is reset in each test. The router is created once for the module and navigated again in each `beforeEach`.
