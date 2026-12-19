---
source: src/modules/notes/routes.ts
source_sha256: 38ec0aebc4e9ab0e27c74bb1971057e18ac43315fb0106779ecc890f2d3717e5
context_sha256: 764262bf86f44cbc7f1ea19b2fb365ced7b3dcfb24127c724e00a19aca9795e9
generated_at: 2026-12-19T11:30:01.566755+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/routes.ts

## Purpose
Defines the route table for the notes module: each path is paired with a lazy-loaded view and the `meta` rules the router checks. It exists so the module can be mounted under the app's module registry. Views load their own records, so no route guard fetches data.

## Key elements
- **Default export**: an array of `RouteRecordRaw` (checked with `satisfies`). Paths are relative, with no leading slash.
- **`NotesList`** (`notes`): lists notes. Requires `access: 'auth'` and `can: ['read', 'Note']`.
- **`NoteCreate`** (`notes/create`): creates a note. Requires `can: ['create', 'Note']`.
- **`NotePublished`** (`notes/published/:id`): the only public route. It has no `access` or `can` meta. It receives `id` as a prop.
- **`NoteTarget`** (`notes/:id`): shows one note. Requires `can: ['read', 'Note']`. It receives `id` as a prop.
- **`NoteEdit`** (`notes/:id/edit`): edits a note. Requires `can: ['update', 'Note']`. It receives `id` as a prop.
- Every route sets `meta.title` to an i18n key (for example `note-target-page.page-title`).
- Every component is loaded with a dynamic `import()` from `./views/`.

## Relationships
- `src/modules/notes/module.ts` is the module definition in the same folder. It is the likely place the module's routes are registered, but this file doesn't show that.
- `src/modules/notes/tests/routes.spec.ts` and `src/modules/notes/tests/note-target-links.spec.ts` are specs for this module. The second one probably covers links to the `NoteTarget` route.

## Notes
- `notes/create` is declared before `notes/:id` so that "create" is not matched as an id.
- `meta.can` is a coarse gate that lets a caller reach the screen. The record's own `actions` decide what is allowed on each row.
- `notes/published/:id` has more segments than `notes/:id`, so it does not conflict with it.
