---
source: src/modules/locales/tests/use-dictionary-cell-editor.spec.ts
source_sha256: f5f561a8b30d844196a57db00706d837900ce17651d43cf8e3638a4272f9003a
context_sha256: e870f9f6d4aaf4d0435f2a6cecf84814278eafcc45c8836db7650f2354bdefdf
generated_at: 2026-12-19T11:29:14.483733+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/use-dictionary-cell-editor.spec.ts

## Purpose
Vitest spec for the `useDictionaryCellEditor` composable, which handles per-cell writes on the locales dictionary board. The store, dialog, notifications, i18n and blocking-error helper are faked at the module boundary. The tests therefore check which of create, edit or remove a given cell state chooses, and what state it leaves behind. The blur rules get the most coverage.

## Key elements
- **Fixtures**
  - `ENGLISH`: the `en` column every test writes into.
  - `OWN_APP` (`'demo-fe'`): the app a new entry is created in.
  - `answered()` and `greetingEntry()`: build `LocaleEntry` objects.
- **Store spies**: `addEntry`, `editEntry` and `removeEntry` are `vi.fn` stubs standing in for the locales store's `useLocalesStore`. `held<T>()` wraps `Promise.withResolvers` for writes that settle on demand.
- **Other module mocks**:
  - `confirm` returns the per-test flag `confirmAnswer` (mocked dialog store).
  - `messages` collects toasts (mocked `useNotificationsStore` from `@guebbit/vue-toolkit`).
  - `vue-i18n`'s `t` echoes the key back.
  - `reportedErrors` collects what the mocked `useBlockingError().report` receives.
- **`editorWith(stored, baselines)`**: builds the composable over an in-memory map of entries keyed by key.
  - `putEntry` and `dropEntry` mutate that map, so `entryAt` answers as it does in the app.
  - `afterWrite` is a spy, so "the column was reloaded" can be asserted.
  - It returns `{ editor, afterWrite, putEntry, dropEntry, app, stored }`.
- **`beforeEach`**: sets a fresh Pinia, clears the mocks, restores real timers, and resets `confirmAnswer`, `messages` and `reportedErrors`.
- **`describe('handleCellBlur')`**:
  - It does nothing when the cell was never typed into, when the draft equals the stored value, when an empty draft meets an absent entry, or when the draft is `null`.
  - It creates an entry in the chosen app when the cell was empty.
  - It edits by the stored entry's id when one exists.
  - It never removes an entry. An emptied cell only forgets its draft.
  - After a successful write it drops the draft and sets `savedCells`. That mark clears after 1500 ms under fake timers.
  - On failure it sets `cellErrors` to `locales-dictionary-page.error-save`, raises no toast, skips `afterWrite`, and still reports the error through `useBlockingError`.
- **`describe('handleCellInput')`**: records the draft, and clears a previous cell error.
- **`describe('handleCellClear')`**: the visible tests cover removal after confirmation, which calls `removeEntry`, toasts `success-remove-named` and calls `afterWrite`. A cancel case is also started. The rest of the file is not shown.

## Relationships
- Tests `useDictionaryCellEditor` from `src/modules/locales/composables/use-dictionary-cell-editor.ts` through its options (`app`, `entryAt`, `baselineAt`, `afterWrite`, `putEntry`, `dropEntry`). It uses the returned `handleCellBlur`, `handleCellInput`, `handleCellClear`, `cellId`, `drafts`, `savedCells` and `cellErrors`.
- Uses `asStub` from `tests/support/stub.ts` to build the partial `Language` fixture.

## Notes
- Remove is deliberately unreachable from a blur. Only the explicit clear action removes an entry, because a confirmation dialog opened by a focus change would be unwanted.
- Failures are shown on the cell, not as toasts, but they are still reported.
- Tests return the promise from `handleCellBlur(...)!` instead of using `async`. A blur that has nothing to do returns `undefined`, and the tests assert that.
