---
source: src/modules/locales/composables/use-dictionary-cell-editor.ts
source_sha256: 2f025a83f05f0bd3ed8498ef1da422a337b142340bd5a27fe2e4a3f10d3d6ed7
context_sha256: 7480f7a5f5eb2362bf9f59ba2a82857d919d690eb1a0842688d36ca44d341d7e
generated_at: 2026-12-14T11:24:02.524230+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/composables/use-dictionary-cell-editor.ts

## Purpose
Composable that owns per-cell writes on the locales dictionary board. It keeps a local draft per cell (keyed by `cellId`) so a blur can distinguish "changed" from "clicked through". It also provides the save, clear and enter handlers that call the locales store. For each cell it tracks the transient saved-mark and error state of that cell's last write.

## Key elements
- **`useDictionaryCellEditor({ app, entryAt, baselineAt, afterWrite, putEntry, dropEntry })`**: the exported composable. The board passes in:
  - `app`: a ref naming the app whose dictionary a new entry is created in.
  - `entryAt` and `baselineAt`: lookups into the aggregation for the current entry and baseline text.
  - `afterWrite`: runs after a write settles, to reload the column, manifest and live app.
  - `putEntry` and `dropEntry`: update the aggregation immediately, before the reload lands.
- **`cellId(tag, key)`**: builds `app|tag|key`. The `|` separator cannot occur in a BCP 47 tag, so two apps' cells for the same key never share state.
- **State**:
  - `drafts`: the typed text per cell.
  - `cells`: a plain map from id to `{app, tag, key}`, because ids are never parsed.
  - `savedCells`: cells showing the check mark. It is cleared after `SAVED_MARK_MS` (1500 ms).
  - `cellErrors`: the inline error message per cell.
  - `boardElement`: a ref to the board element, so a new row's cell can be found and focused.
  - `clearing`: ids whose removal is already asked or running.
- **`writeCell`**: reads the draft and the stored entry afresh. It calls `localesStore.editEntry` if an entry exists, otherwise `localesStore.addEntry`. It writes nothing for an undefined, empty or unchanged draft. On success it calls `putEntry`, drops the draft only if it is still the one just written, shows the saved mark, then reloads the column.
- **`handleCellBlur(language, key)`**: saves through `useCellSaves` if the draft changed. An emptied draft is simply discarded on blur and never deletes anything.
- **`handleCellClear(language, key, event)`**: removes an entry on an explicit action (Enter on an emptied cell, or the clear button), after a confirmation dialog. If there is no entry and no save is running, it only drops the draft. It de-duplicates through `clearing`. The file is cut off partway through this handler, so its remaining steps are not covered here.
- **`failCell`**: puts an inline error message on the cell and reports the error to Faro. If the screen has been left (`saves.isGone()`), it shows a toast naming the key and language, but only when the same viewer is still signed in.
- **`reloadColumn`**: runs `afterWrite`. A failure is only reported, so a cell that did save does not show an error.
- **Helpers**:
  - `forgetDraft`, `forgetError` and `markSaved` manage per-cell state.
  - `inputOf(event)` finds the `<input>` inside the `[data-test=dictionary-cell]` an event came from.
  - `horizontalScrollerOf(element)` (module-level) finds the nearest ancestor whose computed `overflow-x` is `auto` or `scroll`.

## Relationships
- **`src/modules/locales/composables/use-cell-saves.ts`**: `useCellSaves()` serialises one write per cell at a time. It provides `save`, `running` and `isGone()`, and tracks which ids failed.
- **`src/modules/locales/store.ts`**: `useLocalesStore()` supplies `editEntry` and `addEntry`, the actual writes.
- **`src/modules/locales/views/LocalesDictionary.vue`**: the dictionary board view that consumes this composable.
- **`src/modules/locales/tests/use-dictionary-cell-editor.spec.ts`**: tests the composable directly. `use-dictionary-aggregation.spec.ts` and `languages-list-actions.spec.ts` in the same folder, `src/modules/locales/index.ts` and `tests/cross-cutting/module-map.spec.ts` are also linked to it in the dependency graph.
- Besides these, the file imports the dialog store (confirmations), the notifications store from `@guebbit/vue-toolkit` (toasts), `vue-i18n` (messages), `lodash-es` `omit`, `useBlockingError` (only its `report` function, for Faro reporting) and `useSessionStore` (the viewer is compared before and after a failure, so it is not shown to a different user).

## Notes
- The entry is put into the aggregation before the draft is dropped, so the cell never briefly shows the old text.
- A draft typed while a save is in flight is kept, because it is not the one just written.
- Blur compares the draft with the stored text only when no save is running for that cell. While a save runs, the stored text is the old one, so equality proves nothing.
- Removal is deliberately not triggered from blur. A confirmation dialog opened by a focus change would be unrequested and would steal focus.
- Removing an entry reveals the baseline text again and never deletes the bundled text.
