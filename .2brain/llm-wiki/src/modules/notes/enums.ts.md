---
source: src/modules/notes/enums.ts
source_sha256: 8aa94c290fb818fa071a0e6f72a425112eb4fc98525e56ed8e534041ab0fbde3
context_sha256: 3567e2b23d4cfeefca1ba2ad3a37da5c5b04eeb62fb45ae9faac23899b180807
generated_at: 2026-12-14T11:32:48.866361+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/enums.ts

## Purpose
Re-exports the runtime enum constants that the notes module's templates branch on, taken from the generated API (`@api`). A `.vue` file may not import `@api` itself, so the enums are re-exported from this plain TypeScript file. They cover the note lifecycle: the list's status filter, its sort, and its URL state.

## Key elements
- `NoteStatus`: enum re-exported from `@api`. It is used for the note status filter.
- `NoteSortItem`: enum re-exported from `@api`. It is used for the list's sort options.

The file defines no logic of its own. It contains only the one `export { ... } from '@api'` line.

## Relationships
- `src/modules/notes/index.ts`: the module barrel publishes these enums, so siblings read them from `@/modules/notes`.
- `src/modules/notes/views/NotesList.vue`: a template that branches on these enums, so it is the kind of consumer the file exists for.
- `src/modules/notes/tests/publication.spec.ts`: a test of the module's publication, which is related through the dependency graph.

## Notes
- The enums are re-exported by name, one at a time. Adding a new enum means adding it to this export list.
- Code outside the module should import from `@/modules/notes`, not from this file.
