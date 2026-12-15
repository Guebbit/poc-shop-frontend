---
source: src/modules/notes/store.ts
source_sha256: 9c4226046a42faa247d85384ce93d93d2a33d80cf12cc1a961e5dad9c5db7d0c
context_sha256: 0e3dd7f992dffd34ec441aedf90e210d2f80532bd9dc563527b6e89268771897
generated_at: 2026-12-14T11:34:06.190275+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/store.ts

## Purpose
Pinia store (`useNoteStore`, id `'note'`) that holds the notes domain's state and every call the domain makes to the generated API client. It declares the resource through the toolkit's `useStructureCrudApi` and adds hand-written actions for what the generic CRUD doesn't cover: lifecycle transitions, cover upload, a public read, and an idempotent create.

## Key elements
- **`NoteEvent`**: type `'publish' | 'archive' | 'unarchive'`. Each event is its own server endpoint (`POST /notes/{id}/<event>`), mapped to a generated call in the private `EVENT_DOORS` table.
- **`NoteFilters`**: search criteria (`text`, `status`, `sort`) excluding pagination, which the toolkit's search state owns. `sort` is a CSV of JSON:API sort tokens, converted by `sortTokensOf(..., NoteSortItem)`.
- **`useNoteStore`**: the store. The `useStructureCrudApi` setup, with `resourceKey: 'note'` and the shared `queryClient`, wires the generated `listNotes`, `getNoteById`, `createNote`, `updateNoteById` and `deleteNoteById` calls. It exposes:
  - Cache and selection: `notes`, `notesList`, `getNote`, `addNoteRecord`, `selectedNoteId`, `currentNote`.
  - Search and pagination state: `filters`, `loading`, `pageCurrent`, `pageSize`, `pageTotal`, `pageItemList`.
  - Generic actions: `fetchNote`, `watchNote`, `watchNotesSearch`, `updateNote`, `deleteNote`.
- **`createNote(data, options?)`**: wraps the generic `createOne` with an `Idempotency-Key` (`useIdempotencyKey` and `sendKeyed`). The record still lands in the cache.
- **`transitionNote(id, event)`**: calls the event's endpoint and replaces the cached record with the response, which carries the new `actions`.
- **`setCover(id, imageUpload, options?)`**: uploads the cover through the separate multipart route `replaceNoteCover` and replaces the cached record with the returned note.
- **`fetchPublished(id)`**: reads a note through `getNoteById` without touching the cache.

## Relationships
- The module's components, composables and views (`src/modules/notes/components/NoteStatusActions.vue`, `src/modules/notes/composables/use-note-transition.ts`, `src/modules/notes/views/NoteCreate.vue`, `src/modules/notes/views/NoteEdit.vue`) are neighbors in the dependency graph. The transition and cover actions are the natural entry points for them. The file itself doesn't show how they call the store.
- `src/modules/notes/index.ts` and `src/modules/notes/provided.ts` are graph neighbors. Their exact link to the store isn't visible here.
- `src/modules/notes/tests/store.spec.ts` covers the store directly. The other spec files under `src/modules/notes/tests/` are neighbors, probably exercising the store through the views and components.

## Notes
- `createNote` reuses the same idempotency key after a lost connection or `IDEMPOTENCY_IN_FLIGHT`. Any server answer, a 5xx included, mints a fresh key.
- `update` is a PATCH. Omitted fields stay unchanged.
- `fetchPublished` deliberately bypasses the signed-in record cache. A stranger's read and an owner's list are different answers.
- The store's header doc points to the users store as the pattern to follow, and to `docs/understand/state-and-routing.md`.
