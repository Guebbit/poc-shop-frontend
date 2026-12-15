---
source: src/modules/notes/tests/use-note-transition.spec.ts
source_sha256: 8777fea98a5045a5988b1284742bc7b4e33dec24fda146d71c6279e8f7204720
context_sha256: ff352117a8b4aa22272bff0d0d430fbebac1087a21c7a13a3ecfce992f5ca12c
generated_at: 2026-12-14T11:38:10.927161+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/use-note-transition.spec.ts

## Purpose
Vitest spec for the `useNoteTransition` composable, the status-change entry point used by the note detail and edit screens. It checks three behaviours: a success clears the error, a refusal is shown in place, and a 409 also re-reads the record past the cache. It also checks that only one move can run at a time.

## Key elements
- **`Host`**: a small component whose `setup()` calls `useNoteTransition(routedId)` and stores the result in `hosted.current`. This lets the composable run inside a real component setup with the `i18n` plugin.
- **`mountHost()`**: mounts `Host` and returns the composable's API (`changeStatus`, `error`, `busy`).
- **`routed` / `routedId`**: a mutable id, `'ex-1'` by default, that the host routes to. Setting it to `undefined` simulates no routed note.
- **`held()`**: spies on `store.transitionNote` with a promise that stays pending until the test calls `settle.resolve` or `settle.reject`. Returns `{ store, move, settle }`.
- **`MOVED`**: an `aNote({ status: 'published' })` used as the store's answer.
- **`beforeEach`**: resets `routed`, installs a fresh Pinia, and loads the `en` locale.
- **Test cases**:
  - Success calls `transitionNote('ex-1', 'publish')` and leaves `error` falsy.
  - A 409 sets `error` and calls `fetchNote('ex-1', { forced: true })` exactly once.
  - A 500 sets `error` and does not re-read.
  - A second press while a move runs returns `undefined` and sends nothing. `busy` holds the pending status (`'publish'`).
  - A press after the answer goes out normally.
  - `busy` is cleared after a 409 only once the re-read finishes. It is also cleared after a 500.
  - With no routed note, `changeStatus` returns `undefined` and `busy` stays unset. A later press with a note routed still goes out.

## Relationships
- Tests `useNoteTransition` from `src/modules/notes/composables/use-note-transition.ts`.
- Spies on `useNoteStore` from `src/modules/notes/store.ts`, stubbing `transitionNote` and `fetchNote` so no real requests are made.
- Uses `aProblem` from `tests/support/unit/fixtures.ts` to build 409 and 500 problem errors.
- Uses `aNote` from `tests/support/unit/fixtures-notes.ts` to build the note fixture.
- Calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` at module load, before any test runs.

## Notes
- Tests return promises instead of using `async`/`await`. They wrap `changeStatus(...)` in `Promise.resolve(...)` or chain `.then` on it.
- `changeStatus` can return `undefined`, either when a move is already running or when no note is routed. Tests assert this directly.
- The "free again after a 409" test records `busy` inside the delayed `fetchNote` mock. It does this to prove that `busy` stays set during the re-read.
