---
source: src/modules/locales/composables/use-cell-saves.ts
source_sha256: 55ac0b3c99a20de0ea39978ecfa29262f8622ea47aa67f2f2092f6d6c701300c
context_sha256: b14f7c76e1fea8b24bc5186dff02a680cabbb65a13f7cd9c09521a6a23431bdc
generated_at: 2026-12-14T11:23:20.141440+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/composables/use-cell-saves.ts

## Purpose
Provides a per-cell save queue so that only one write per cell is in flight at a time. If a save is requested while one for the same cell is running, it waits and then runs after the first with whatever the cell holds at that point. It is shared by the dictionary board and the entries page, which both save a text field on blur or Enter.

## Key elements
- `CellSave` (interface): describes one save.
  - `write`: sends the request.
  - `again`: the repeat run after the previous save settles. It re-reads the cell and does nothing if nothing is left to save.
  - `onFailure`: shows the cell's message and reports the error.
- `useCellSaves()`: composable that creates one editor's queue. It returns `{ running, save, forgetFailure, isSettling, isGone }`.
- `running`: reactive `Set` of cell ids whose write is in flight.
- `save(id, { write, again, onFailure })`:
  - If the cell is idle, it runs `write()` and returns a promise that resolves to `true` on success or `false` on failure.
  - If the cell is busy, it stores one waiting repeat for that id, replacing any earlier one, and returns `undefined`.
  - When a write settles, the waiting repeat runs.
- `forgetFailure(id)`: clears a cell's failed flag once its text changes, so the next write is a fresh attempt.
- `isSettling(id)`: true when a write is running and the cell is not marked failed.
- `isGone()`: true once the owning scope has been disposed.

## Relationships
- Per its module doc, it is shared by the dictionary board (`use-dictionary-cell-editor.ts`) and the entries page (`LocaleEntries.vue`), which both save a text field on blur or Enter. `use-cell-saves.spec.ts` covers it.
- `index.ts` and `logger.ts` are graph neighbors, but this file does not import or call them. Reporting of failures is left to the caller's `onFailure`.

## Notes
- A waiting save is bound to the viewer who asked for it (taken from the session store) and only runs if that viewer is still signed in.
- A failed write drops the waiting repeat and marks the id as failed. The message stays on the cell and the text is kept, so no second request carries the same text.
- The `gone` flag only affects failure handling, through `isGone()`. A save that is already waiting still runs after the scope is disposed.
- `onScopeDispose(..., true)` is passed so that a queue created outside a scope (a test or a script) does not warn.
- The caller's "is there anything to save?" checks run before `save`, not inside it.
- The `waiting` map is plain and non-reactive. Only `running` and `failed` are reactive, and `failed` is not exposed directly.
