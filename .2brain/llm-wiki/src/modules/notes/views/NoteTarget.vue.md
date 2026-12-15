---
source: src/modules/notes/views/NoteTarget.vue
source_sha256: 0d326a31aa96f40d334ad12fec0dde808d848e093d45d557a346da243741a2d6
context_sha256: 44836fbdcb8039e4b12eeba6961d151cf42787376c2b7592d5bae6d6b6a606a4
generated_at: 2026-12-14T11:39:21.121302+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/views/NoteTarget.vue

## Purpose
Detail screen for a single note (`NoteTargetPage`). It reads the note selected by the route `id` from the store cache and lays it out with the shared detail skeleton. It also hosts the status transition controls, the delete flow, and links to related screens (edit, translations, public view, history, list).

## Key elements
- **Two script blocks**: a plain `<script>` that only sets the component `name` to `NoteTargetPage`, plus `<script setup>` for the logic.
- **`id` prop**: optional route note id.
- **`watchNote(() => id, { onError: onMissingRecord })`**: selects and hydrates the note when the id changes. A 404 or 403 goes to the Error page through `useMissingRecord`.
- **`currentNote`**: the displayed note, taken from the note store with `storeToRefs`.
- **`useNoteTransition(() => id)`**: returns `changeStatus`, `busy` and `error` (`statusError`).
- **`provideNote({ note, changeStatus, busy })`**: provides these to descendants. `NoteStatusActions` is the injecting half.
- **`handleDelete`**: wrapped in `singleFlight`. It asks for confirmation through the dialog store. If accepted, it clears the previous delete error and calls `deleteNote(id)`. On success it shows a toast and pushes to `NotesList`. On failure it reports the error through `useBlockingError`.
- **`heroTitle`**: the note title, falling back to the route id, then the page title translation.
- **`publicationText` / `asideFields`**: `publicationText` is built from `publicationOf(note)` (`state`, `firstPublishedAt`) and the `note-publication.<state>` translation. `asideFields` holds the aside card rows: publication, created at, updated at.
- **`translationsTo`**: a `linkIfRouted` link to `EntityTranslations`, absent if the build has no such route.
- **`historyTo`**: from `useHistoryLink`, absent when the screen doesn't exist or the viewer may not enter it.
- **Template**: `ItemDetailLayout` with hero, stats (status), a details card (body, owner, optional cover image), aside summary, and an actions slot.

## Relationships
- `src/modules/notes/components/NoteStatusActions.vue`: rendered inside the details card when the note's `actions` allow publish, archive or unarchive. It gets the note and `changeStatus` through provide/inject, not props.
- `src/modules/notes/composables/use-note-transition.ts`: supplies `changeStatus`, `busy` and `statusError`.
- `src/modules/notes/provided.ts`: supplies `provideNote`.
- `src/modules/notes/store.ts`: supplies `useNoteStore` (`watchNote`, `deleteNote`, `currentNote`).
- `src/modules/notes/domain/index.ts` and `src/modules/notes/domain/publication.ts`: `publicationOf` produces the publication state and first-publish date.
- `src/modules/notes/tests/note-target-confirm-once.spec.ts`, `src/modules/notes/tests/note-target-history.spec.ts` and `src/modules/notes/tests/note-target-links.spec.ts`: specs for this page. The file names suggest they cover single-flight delete confirmation, the history link and the link buttons.

## Notes
- Every control follows the note's own `actions` flags (`update`, `delete`, `publish`, `archive`, `unarchive`). The page doesn't decide permissions itself, except that the translations button also needs `session.can('read', 'Translation')`.
- Errors use two channels. Status and delete failures show in place through `InlineErrorAlert` (`data-test` `note-target-status-error` and `note-target-delete-error`), not as toasts. Only the delete success message is a toast.
- The "open public" button shows only when `status === 'published'` and links to `NotePublished`.
- While the note loads, the details card shows a loading message, and the status stat shows `—`.
