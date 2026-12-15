---
source: src/modules/notes/tests/note-create-view.spec.ts
source_sha256: 2e33ef20ab335088aee13daf404e925d63be2f9d497114a37a2ffd2b200de691
context_sha256: e8be99a265538db17599b2313eef1de53addda92e95a0e02463473632224d3e0
generated_at: 2026-12-14T11:35:25.786491+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/note-create-view.spec.ts

## Purpose
A Vitest component spec that mounts the real `NoteCreate` page against a real memory-history router. It covers client-side validation, the exact payload sent, where a successful create navigates, and how server refusals are shown. The store's `createNote` is spied at the store level. The HTTP layer below it has its own suite.

## Key elements
- `wireModulesIntoCore()`: called at module load to wire the modules into the core before anything mounts.
- `router`: a memory-history router with a `/:locale` parent route (`RouterView`) whose children come from `collectModuleRoutes(enabledModules)`. The post-create redirect is therefore a real navigation.
- `CREATED`: a `Note` fixture typed against the generated `@types` contract, so contract changes break compilation here.
- `mountPage()`: spies on `useNoteStore().createNote` and then mounts `NoteCreate` with the router, vuetify and i18n plugins. It stubs `LayoutDefault` with a plain slot wrapper and attaches to `document.body`. It returns `{ wrapper, create }`.
- `fillAndSubmit(wrapper, title)`: sets the title and the body `A body`, triggers form submit, then `flushPromises`.
- `beforeEach`: sets a fresh Pinia, clears `document.body`, loads the `en` locale, and navigates to `/en/notes/create`.
- Test cases in `describe('NoteCreate')`:
  - Title and body inputs carry `required`, and `[data-test=required-note]` reads `* required`.
  - An empty title shows a validation message and `createNote` is not called.
  - A valid submit calls `createNote` with `{ title, body }` and then navigates to `/en/notes/ex-1`.
  - A 422 problem naming `field: 'body'` shows its message on the body field, and the route stays on the create page.
  - A 500 problem shows `[data-test=note-create-error]`, and the route stays on the create page.

## Relationships
- `src/modules/notes/views/NoteCreate.vue`: the component under test. It is driven through `data-test` selectors for the title, body, form, required-note and error elements.
- `src/modules/notes/store.ts`: supplies `useNoteStore`. Its `createNote` action is the only thing mocked.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.
- `tests/support/unit/fixtures.ts`: provides `aProblem(status, errors)`, which builds the rejected errors for the 422 and 500 cases.
- It also depends on `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` and `@/modules`.

## Notes
- The spy must be installed before `mount`, because the view destructures `createNote` at setup.
- The success case uses `vi.waitFor` to poll until the route ends in `/ex-1`, since navigation is asynchronous.
- Tests are written as returned promise chains instead of `async/await`.
