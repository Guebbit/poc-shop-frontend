---
source: src/modules/notes/routes.ts
source_sha256: 38ec0aebc4e9ab0e27c74bb1971057e18ac43315fb0106779ecc890f2d3717e5
context_sha256: 764262bf86f44cbc7f1ea19b2fb365ced7b3dcfb24127c724e00a19aca9795e9
generated_at: 2026-12-14T11:33:41.855690+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/routes.ts

## Purpose
Route table for the notes module. It pairs each path with a lazy-loaded view and the metadata the router checks (access rule, required action, page title). Views load their own records, so no route guard fetches data. The module template is documented at `docs/understand/modules.md#the-module-template`.

## Key elements
- **Default export**: an array of `RouteRecordRaw` (checked with `satisfies`), mounted under the app's module registry. It contains five routes:
  - `notes` (`NotesList`): requires `access: 'auth'` and `can: ['read', 'Note']`. Loads `src/modules/notes/views/NotesList.vue`.
  - `notes/create` (`NoteCreate`): requires `access: 'auth'` and `can: ['create', 'Note']`. Loads `src/modules/notes/views/NoteCreate.vue`.
  - `notes/published/:id` (`NotePublished`): the only public route. It has only a `title` in its meta, with no `access` or `can`. It takes `props: true` and loads `src/modules/notes/views/NotePublished.vue`.
  - `notes/:id` (`NoteTarget`): requires `access: 'auth'` and `can: ['read', 'Note']`. It takes `props: true` and loads `src/modules/notes/views/NoteTarget.vue`.
  - `notes/:id/edit` (`NoteEdit`): requires `access: 'auth'` and `can: ['update', 'Note']`. It takes `props: true` and loads `src/modules/notes/views/NoteEdit.vue`.
- **`meta.title`**: an i18n key such as `notes-list-page.page-title`.

## Relationships
- `src/modules/notes/module.ts` is the module definition. Going by the file's docs, this table is mounted under the app's module registry.
- `src/modules/notes/tests/routes.spec.ts` and `src/modules/notes/tests/note-target-links.spec.ts` are the neighboring specs. They are presumably where the route table and the `NoteTarget` route are tested.

## Notes
- `notes/create` is declared before `notes/:id` so that the word `create` cannot be read as an id. Keep this order when adding routes.
- `meta.can` is a coarse gate that lets a caller in. The record's own `actions` decide per row.
- Route names are `NotesList`, `NoteCreate`, `NotePublished`, `NoteTarget` and `NoteEdit`.
- Anything that should be public must omit `access`, as `NotePublished` does.
