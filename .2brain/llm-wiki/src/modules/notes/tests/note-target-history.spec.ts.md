---
source: src/modules/notes/tests/note-target-history.spec.ts
source_sha256: 2109d3f6bdb025c879ad6aa0186fd295cd34dce0b7bdd3db5e57ab21ea25bce5
context_sha256: b46c26e10ea72b40eb7e0c8231f520b9f5f46a226e8400df98629e5944ce5e8d
generated_at: 2026-12-14T11:36:28.625870+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/note-target-history.spec.ts

## Purpose
Vitest spec for the History button on `NoteTarget`, run on builds that include the `observability` module (`// requires-module: observability`). It mounts the page against the real `AuditLog` route, so whether the button appears depends on the viewer's `read:AuditLog` ability. The sibling `note-target-links.spec.ts` covers the same button with a stub route, which holds on every tier.

## Key elements
- `wireModulesIntoCore()`: called at module load to wire the modules into core.
- `open(canReadAuditLog)`: test helper that does the following:
  - Builds a memory-history router. Its routes are `collectModuleRoutes(enabledModules)` nested under `/:locale`.
  - Signs in with `signInForTest()`, then sets the viewer to an `editor` and sets tenant abilities to `[['read','AuditLog']]` or `[]`.
  - Adds a draft note `ex-1` to the note store and selects it.
  - Mocks `store.watchNote` to return a no-op.
  - Navigates to `/en/notes/ex-1`, mounts `NoteTarget` with the router, vuetify and i18n, then flushes promises and returns the wrapper.
- `beforeEach`: sets a fresh Pinia and loads the `en` locale.
- Tests, selecting `[data-test=note-history]`:
  - With the ability, the button's `href` is `/en/audit?target=ex-1`.
  - Without it, the element does not exist.

## Relationships
- `src/modules/notes/views/NoteTarget.vue`: the component under test.
- `src/modules/notes/store.ts` (`useNoteStore`): `addNoteRecord` seeds the note, `selectedNoteId` is set, and `watchNote` is spied on.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.
- `tests/support/unit/fake-session.ts`: provides `signInForTest`.
- `tests/unit/app/development-panel.spec.ts`: listed as a graph neighbor. This file shows no direct interaction with it.

## Notes
- The audit route comes from the real module registry, not a stub. The spec only makes sense when the `observability` module is present.
- Abilities are set through `session.setAbilities({ tenant, platform })`. `platform` is always empty here.
