---
source: src/modules/notes/tests/note-target-links.spec.ts
source_sha256: 7e7117fe17b6291821da470e0845596a520a0c0fafec5d667314911e54c3c93a
context_sha256: e3228fc0201c225aae33a00c4cdf3252ff7dd1a40bb627b6d3337dc8c9ba6deb
generated_at: 2026-12-14T11:36:43.225550+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/note-target-links.spec.ts

## Purpose
Vitest spec for the link buttons on the `NoteTarget` page: translations, public page and history. It checks that each button follows the viewer's ability or access rule, the note's status, and whether the current build has the target screen's route. It stubs the target screens so the tests pass on any tier.

## Key elements
- `screenRoutes`: stub routes `EntityTranslations` (`locales/translations/:entityType/:id`) and `AuditLog` (`audit`, `meta.access: 'auth'`). Both render a bare `RouterView`. They stand in for screens owned by other modules, which a given tier may not include.
- `routerOf(routes)`: builds a memory-history router with the given routes as children of `/:locale`.
- `noteWith(status)`: builds a `Note` fixture (`id: 'ex-1'`) with every `actions` flag set to `false`.
- `open({ status?, can?, routes? })`: the test harness.
  - It signs in through `signInForTest()` and sets the viewer to an `editor`.
  - It sets tenant abilities from `can`.
  - It adds the note to the store and selects it.
  - It mocks `store.watchNote`.
  - It navigates to `/en/notes/ex-1`, mounts `NoteTarget` with the router, vuetify and i18n, and flushes promises.
  - By default it uses `notesRoutes` plus `screenRoutes`, and the note status defaults to `draft`.
- `beforeEach`: sets a fresh Pinia and loads the `en` locale.
- `describe('the note page buttons')` cases:
  - The translations link `[data-test=note-translations]` points to `/en/locales/translations/note/ex-1`. It appears only with the `read:Translation` ability.
  - The public link `[data-test=note-open-public]` is absent for `draft` and `archived` notes. It points to `/en/notes/published/ex-1` for a `published` note.
  - The history link `[data-test=note-history]` points to `/en/audit?target=ex-1` when the build routes the audit log.
  - With only `notesRoutes`, neither the translations link nor the history link is rendered, even when the viewer holds `read:Translation`.

## Relationships
- `src/modules/notes/views/NoteTarget.vue`: the component under test, mounted with `id: 'ex-1'`.
- `src/modules/notes/routes.ts`: `notesRoutes` is the default route set. It is also used alone to simulate a build without the other modules' screens.
- `src/modules/notes/store.ts`: `useNoteStore` supplies `addNoteRecord`, `selectedNoteId` and `watchNote`, which is spied on to avoid a real watch.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` runs at import time to wire modules into the core.
- `tests/support/unit/fake-session.ts`: `signInForTest()` creates the signed-in test session.

## Notes
- The expected `href` values include the `/en` locale prefix, because every route sits under `/:locale`.
- Absence of the translations and history links in the notes-only build shows that the page checks for the route's existence. The ability alone is not enough.
- `open` returns a promise chain rather than being an `async` function.
- Besides the neighbors above, the file also imports `useSessionStore`, `i18n`/`loadLocale` and `vuetify` from the app's shared code.
