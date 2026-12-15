---
source: tests/support/unit/fixtures-notes.ts
source_sha256: ef4201fc10a250cb2e6f4a490b32796b3fd0d1d05ec9e5bbed93f71ac94692d5
context_sha256: 9a1c5b90d2cff339cf498d898f4dabb26a5e034399ac40a391fddebf3a06a3e3
generated_at: 2026-12-14T14:32:58.344224+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/fixtures-notes.ts

## Purpose
A typed test-fixture factory for the `notes` module's contract entity. It gives unit specs a valid `Note` with sensible defaults, so each case only states the fields it cares about. The file is tagged `// requires-module: notes` and is deleted along with the module.

## Key elements
- `aNote(overrides?: Partial<Note>): Note`: builds a note shaped like a `GET /notes/{id}` response. Defaults:
  - `id: 'ex-1'`
  - `title: 'A title'`
  - `body: 'A body'`
  - `status: 'draft'`
  - `userId: 'u-1'`
  - `createdAt: '2026-01-01T00:00:00.000Z'`
  - `actions`: all five flags (`publish`, `archive`, `unarchive`, `update`, `delete`) set to `false`

  Any `overrides` are spread over these defaults.

## Relationships
- Calls `contractBody` from `tests/support/unit/orval-fixture-schema.ts`, passing the generated `GetNoteByIdResponse` schema from `@api/schemas`. This is what validates the fixture against the contract.
- Uses the `Note` type from `@types`.
- Used by these specs:
  - `src/modules/notes/tests/note-status-actions.spec.ts`
  - `src/modules/notes/tests/provided.spec.ts`
  - `src/modules/notes/tests/store.spec.ts`
  - `src/modules/notes/tests/use-note-transition.spec.ts`
  - `tests/unit/app/forget-viewer-queries.spec.ts`

## Notes
- The factory is typed against `Note` and also parsed through `GetNoteByIdResponse`. An override the contract refuses therefore fails at the factory, not later in the spec.
- The value returned is the original object, not the parsed result.
- The `// requires-module: notes` header marks the file as dependent on the optional `notes` module.
