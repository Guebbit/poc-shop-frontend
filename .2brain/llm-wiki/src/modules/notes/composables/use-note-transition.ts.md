---
source: src/modules/notes/composables/use-note-transition.ts
source_sha256: 4554e889a6046f9676b83401e63f43f20f2d0529c63d414450730bf06cfbb1a9
context_sha256: e20e51d6d5a3fb274a00304f551ddf4cd6ebe96c71872bf2954ee0b96d4dac72
generated_at: 2026-12-14T11:32:25.853970+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/composables/use-note-transition.ts

## Purpose
Composable that drives a note's lifecycle "status door" for the detail and edit screens. It asks the server to apply an event to the routed note, reports success or failure, and re-reads the note when the server answers 409 (a peer moved it first). It exists because two callers share this behavior.

## Key elements
- **`useNoteTransition(id)`**: takes a getter `id: () => string | undefined`, read when a move is requested. Returns `{ changeStatus, busy, error, clearError }`.
- **`changeStatus(event)`**: wrapped in `singleFlight`.
  - It does nothing and returns `undefined` if a move is already running or there is no routed id.
  - Otherwise it clears the error, sets `busy`, and calls `store.transitionNote(target, event)`.
  - On success it shows a toast with the i18n key `note-target-page.success-status`.
  - On failure it calls `report(error)`. If `absentIs(error, 409)` is true, it also runs `store.fetchNote(target, { forced: true })`.
  - It always resets `busy` to `undefined` at the end.
- **`busy`**: a `ref<NoteEvent>` holding the event being applied, or `undefined`.
- **`error`** and **`clearError`**: the blocking-error message and its reset, from `useBlockingError`.

## Relationships
- **`src/modules/notes/store.ts`**: uses `useNoteStore`, `transitionNote`, `fetchNote` and the `NoteEvent` type.
- **`src/modules/notes/views/NoteTarget.vue`** (detail screen) and **`src/modules/notes/views/NoteEdit.vue`** (edit screen): the two callers the header comment names.
- **`src/modules/notes/tests/use-note-transition.spec.ts`**: the spec for this composable.
- **`src/modules/notes/index.ts`**: a module neighbor in the graph. The file content shows no direct interaction with it.
- Other imports: the helpers `absentIs`, `singleFlight` and `useBlockingError` come from `@/infrastructure/utils/`. Toasts come from `useNotificationsStore` in `@guebbit/vue-toolkit`, and strings from `vue-i18n`.

## Notes
- After a 409, the forced re-read means the buttons reflect what the server now offers. The next PATCH from an open edit form goes out unconditional, because the transport drops a stale `If-Match` on a forced read (`src/infrastructure/http/etag.ts`).
- Presses during a running move are dropped on purpose. A second request would only meet a 409 for a move that already worked.
- The header comment says to delete the file if your record has no action door with a 409. It points to `docs/understand/request-flow-strategies.md#conditional-writes`.
