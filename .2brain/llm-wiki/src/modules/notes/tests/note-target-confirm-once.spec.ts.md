---
source: src/modules/notes/tests/note-target-confirm-once.spec.ts
source_sha256: 13d67db46b87dfe53f61b52addc8ba3ad4908d9cdef6e4510a4dacdc1e82ebfd
context_sha256: 9a60ff42f533dbb7542f63608c7f8229fc470208a477f751f6dfe63d4a87c96e
generated_at: 2026-12-14T11:36:17.977707+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/note-target-confirm-once.spec.ts

## Purpose
A Vitest regression test for `NoteTarget`'s delete button. It checks that pressing delete twice before the first confirmation resolves asks for confirmation only once and deletes the note only once.

## Key elements
- **`router`**: a memory-history router built on `collectModuleRoutes(enabledModules)` under `/:locale`, so the page's links resolve against the real route tree.
- **`NOTE`**: a fixture `Note` (`ex-1`, status `draft`) whose `actions` allow `update` and `delete`, so the delete button is available.
- **`beforeEach`**: creates and activates a fresh Pinia, loads the `en` locale, then navigates to `/en/notes/ex-1` and waits for the router to be ready.
- **Test "deletes once"**:
  - Seeds the store with `addNoteRecord` and sets `selectedNoteId`.
  - Stubs `watchNote` to return a no-op function.
  - Mocks `deleteNote` to resolve and the dialog store's `confirm` to resolve `true`.
  - Mounts `NoteTarget` with the router, Vuetify and i18n plugins.
  - Fires two `click` events together on `[data-test=note-delete]`.
  - Asserts that `confirm` and `deleteNote` were each called exactly once.

## Relationships
- `src/modules/notes/views/NoteTarget.vue`: the component under test, mounted with `props: { id }`. It must render a `[data-test=note-delete]` element.
- `src/modules/notes/store.ts` (`useNoteStore`): supplies the real store. The test spies on `watchNote` and `deleteNote` and uses `addNoteRecord` and `selectedNoteId` to seed state.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the router is built, to wire the modules into the core.

## Notes
- Both clicks are triggered concurrently with `Promise.all`, so the second press lands while the first `confirm` is still pending.
- Only the store's actions and the dialog's `confirm` are mocked. The component, router, i18n and Vuetify are real.
