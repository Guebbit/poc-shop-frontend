---
source: src/modules/notes/tests/note-published-view.spec.ts
source_sha256: db5b104236843cbd365940d1d40dd3fb1a7daa32bee3072e0e74d5cfb12732d3
context_sha256: 40ea403c09340cfb6f5fedb6a73fd18bf01cb3ebf12e6965b3c350dcc1dc01db
generated_at: 2026-12-14T11:35:55.659300+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/note-published-view.spec.ts

## Purpose
Vitest spec for the `NotePublished` view, the public page for a published note. The page reads through the store's public call (`fetchPublished`) and holds the result locally. A 404 sends the visitor to the shell's Error page. The same 404 is returned for drafts and archived notes. The spec covers the happy path, the loading state, the 404 redirect, and stale or late responses.

## Key elements
- **`router`**: a memory-history router built from the real module routes (`collectModuleRoutes(enabledModules)`) under `/:locale`. It adds a stub `Error` route (`error/:status/:message?`) so the redirect has a target.
- **`PUBLISHED`**: the `Note` fixture (`ex-1`, status `published`, with `publishedAt`) used by every case.
- **`mountPage(answer)`**: spies on `useNoteStore().fetchPublished` before mounting, because the view reads as soon as it is set up. It mounts `NotePublished` with `id: 'ex-1'` and the router, Vuetify and i18n plugins. `LayoutDefault` is stubbed with a plain slot. It returns `{ wrapper, fetchPublished }`.
- **`beforeEach`**: sets a fresh Pinia, clears `document.body`, loads the `en` locale, and navigates to `/en/notes/published/ex-1`.
- **Test cases**
  - Renders the body (`[data-test=note-published-body]`) and "Published on <formatDateTime>". It does not show "Published by". It also checks that `fetchPublished` was called with `'ex-1'`.
  - A 404 rejection leads to the `Error` route. It uses `vi.waitFor`.
  - While the read is pending, the body element does not exist.
  - Nested `describe` for reads that land after the page moved on. It uses `mountHeld()`, which gives each id (`ex-1`, `ex-2`) its own `Promise.withResolvers` promise.
    - A late `ex-1` response does not overwrite the `ex-2` note after `setProps({ id: 'ex-2' })`.
    - A late `ex-1` 404 does not redirect to Error.
    - A 404 that arrives after `unmount()` does not redirect to Error.

## Relationships
- **`src/modules/notes/views/NotePublished.vue`**: the component under test. It is mounted directly.
- **`src/modules/notes/store.ts`**: `useNoteStore().fetchPublished` is mocked to control what the view receives.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at import time to register modules with the core before the router is built.
- **`tests/support/unit/fixtures.ts`**: `aProblem(404, [...])` builds the API's reject envelope. The tests attach it to an `Error`.
- Also uses `@/i18n`, `@/ui/vuetify`, `@/kernel/registry`, `@/modules`, and `formatDateTime`.

## Notes
- Rejections are `Object.assign(new Error('Not Found'), aProblem(...))`. This satisfies the lint rule about rejection reasons, and the page still reads `status` from the object.
- In `mountHeld`, `mountPage` installs a spy first. A second `vi.spyOn` on `fetchPublished` then replaces its implementation with a per-id lookup.
- The tests return promise chains instead of using `async`/`await`.
