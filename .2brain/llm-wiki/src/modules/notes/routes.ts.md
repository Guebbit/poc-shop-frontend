---
source: src/modules/notes/routes.ts
source_sha256: 38ec0aebc4e9ab0e27c74bb1971057e18ac43315fb0106779ecc890f2d3717e5
context_sha256: 764262bf86f44cbc7f1ea19b2fb365ced7b3dcfb24127c724e00a19aca9795e9
<<<<<<< HEAD
generated_at: 2026-12-14T11:33:41.855690+00:00
=======
generated_at: 2026-12-19T06:20:36.773677+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/routes.ts

## Purpose
<<<<<<< HEAD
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
=======
Declares the route table for the notes module as an array of `RouteRecordRaw` entries. Each route pairs a path with a lazy-loaded view and `meta` that the router checks. Views load their own records, so no route guard fetches data. The `meta.can` rule is a coarse gate that lets a caller in. The record's own `actions` then decide per row.

## Key elements
- **Default export**: an array of route records, typed with `satisfies RouteRecordRaw[]`. The module registry mounts it.
- **`NotesList`** (`notes`): requires `auth` and `can: ['read', 'Note']`. Loads `NotesList.vue`.
- **`NoteCreate`** (`notes/create`): requires `auth` and `can: ['create', 'Note']`. Loads `NoteCreate.vue`.
- **`NotePublished`** (`notes/published/:id`): the only public route. It has no `access` or `can` in its meta, and its comment says anyone may read a published note. Loads `NotePublished.vue` with `props: true`.
- **`NoteTarget`** (`notes/:id`): requires `auth` and `can: ['read', 'Note']`. Loads `NoteTarget.vue` with `props: true`.
- **`NoteEdit`** (`notes/:id/edit`): requires `auth` and `can: ['update', 'Note']`. Loads `NoteEdit.vue` with `props: true`.
- Every route has a `meta.title` i18n key, such as `note-create-page.page-title`.

## Relationships
- `src/modules/notes/module.ts`: the sibling module definition. It is the likely place this table is registered. The file says only that the routes are "mounted under the app's module registry".
- `src/modules/notes/tests/routes.spec.ts` and `src/modules/notes/tests/note-target-links.spec.ts`: tests in the same module that sit next to these routes. The latter name suggests it covers links to the `NoteTarget` route.

## Notes
- Order matters. `notes/create` is declared before `notes/:id` so that "create" is not read as an id.
- `notes/published/:id` has more path segments than `notes/:id`, so it does not clash with it.
- Paths are relative, with no leading slash, which fits mounting under a parent.
- Each screen names its action in `meta.can` as an `[action, subject]` pair, such as `['update', 'Note']`.
- The view components are imported lazily from `./views/`.
- Docs: `docs/understand/modules.md#the-module-template`.
>>>>>>> core
