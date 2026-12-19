---
source: tests/e2e/specs/journeys/at2-fix-a-typo-in-the-dictionary.cy.ts
generated_at: 2026-12-19T12:04:43.736897+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at2-fix-a-typo-in-the-dictionary.cy.ts

## Purpose
Cypress end-to-end journey "AT2 · Fix a typo in the dictionary". It drives the locales module's dictionary board, where each language is a column, as an `editor`. It covers editing, clearing, completing and bulk-replacing translations, and it covers leaving the board mid-edit without losing typed text. The file is tagged `// requires-module: locales`.

## Key elements
- **Constants**
  - `HERO_KEY` is `static-pages.legal.title`, the key used for the typo fix and the clear.
  - `HERO_ENGLISH` is `Legal notice`, and `HERO_SPANISH` is `Aviso legal`.
  - `NEW_KEY` is `e2e.at2.typo`, a key that doesn't exist yet.
  - `COLUMNS` lists the five native language names: English, Español, Français, Italiano, 日本語.
- **`cellOf(key, nativeName)`** finds the board cell input for a key in one language. It matches on `[data-test=dictionary-cell][data-key=…]` and the input's `aria-label` containing the native name.
- **`filterBoardTo(key)`** clears the text filter, types the key and presses Enter. It then waits for that key's cell to exist.
- **`beforeEach`** visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **Test 1, the main journey.** Its steps:
  - Spanish starts with `data-state=missing` for the legal title.
  - Typing the correction and pressing Enter saves it and shows `dictionary-cell-saved`. `/es/legal` then shows "Aviso legal" in the `h1`.
  - Clearing the cell through the clear icon, then confirming in the dialog, makes `/es/legal` fall back to "Legal notice".
  - A new key is filled in all five languages. It disappears when the "incomplete only" filter is on and reappears when the filter is off.
  - A replace-mode import of an in-memory JSON file named `es.json` on `/en/locales` leaves one Frontend entry. The API app's two entries are untouched.
  - Pasted text that isn't JSON shows `import-error` and disables submit.
  - Adding an existing key shows "That key is already on the board."
  - The API board has no `dictionary-no-baseline` notice.
  - A filter that matches nothing shows the "No key matches" empty state.
- **Test 2, Back navigation.** It reaches the board through the `dictionary-link` on the languages list. Its steps:
  - Typing without pressing Enter and then going back saves the cell silently, with a 201 POST and no dialog.
  - A stubbed 500 on `PUT .../entries/*` keeps the text. The cell shows "This cell could not be saved" and Back opens a dialog.
  - Cancel ("Stay") keeps the text in the field.
  - Once the stub is replaced with a pass-through (`request.continue()`), Enter saves with a 200 and Back leaves silently.

## Relationships
The file has no graph neighbors and imports nothing. It relies on custom Cypress commands defined elsewhere in the test setup (`cy.step`, `cy.restore`, `cy.loginAs`, `cy.pickOption`), and on the app's `data-test` attributes and the `/en/locales`, `/en/locales/dictionary` and `/es/legal` routes.

## Notes
- The clear icon only shows on hover, so the test clicks it with `{ force: true }`. The press itself is what is under test.
- The doc comment says that a cleared cell falls back to the language's own shipped file when one exists (Italian has one). Otherwise it falls back to English. Spanish ships no file, so it falls back to English.
- The test 1 steps depend on each other and run in order inside a single `it`.
- The "incomplete only" and file-input checkboxes are toggled with `{ force: true }`.
- The Back test uses `cy.go('back')`, so it opens the board from the languages list to keep Back inside the app.
