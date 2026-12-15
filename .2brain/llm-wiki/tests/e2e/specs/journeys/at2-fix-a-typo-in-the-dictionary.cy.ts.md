---
source: tests/e2e/specs/journeys/at2-fix-a-typo-in-the-dictionary.cy.ts
source_sha256: 8f5ca4670fb90ef2a3f44176ad3ed2b33ba258fef6efc0915a8e2f17d58c638c
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:50:16.678568+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at2-fix-a-typo-in-the-dictionary.cy.ts

## Purpose
Cypress end-to-end journey "AT2 · Fix a typo in the dictionary". It exercises the locales module's dictionary board, where each language is a column. An editor corrects, clears and completes translations and replaces a language's dictionary by import. The file also checks that leaving the board mid-edit never loses typed text. The first line, `// requires-module: locales`, marks the module this spec depends on.

## Key elements
- `HERO_KEY` (`static-pages.legal.title`): the key used for the typo fix and the clear. It is the title of the legal notice, a page core ships.
- `HERO_ENGLISH` and `HERO_SPANISH`: the English fallback title ("Legal notice") and the corrected Spanish title ("Aviso legal").
- `NEW_KEY` (`e2e.at2.typo`): a key that exists nowhere yet. The test completes it in every language.
- `COLUMNS`: the five native language names (English, Español, Français, Italiano, 日本語), filled in that order.
- `cellOf(key, nativeName)`: returns the input of a `dictionary-cell` for a key. It finds the input by the column's native name in its `aria-label`.
- `filterBoardTo(key)`: types the key into the text filter and presses Enter, so that key's row is the only one shown. It then asserts the row exists.
- Test 1, "edits a cell, clears it back to English, completes a key and replaces a dictionary":
  - Fixes the Spanish title and checks that `/es/legal` shows it.
  - Clears the cell through the clear icon, which needs `force: true` because the icon only shows on hover. It confirms the dialog and checks that `/es/legal` falls back to English.
  - Completes the new key in all five languages and checks that the "incomplete only" filter hides it.
  - Imports a JSON file in replace mode on the Spanish Frontend entries. Afterwards one entry remains, and the API app keeps its 2 entries.
  - Checks that pasted text that is not JSON shows an error and disables submit.
  - Checks that a duplicate key shows "That key is already on the board."
  - Checks that the API app's board has no `dictionary-no-baseline` notice.
  - Checks that a filter matching nothing shows `dictionary-empty` with "No key matches".
- Test 2, "saves a typed cell on Back without asking, and asks only about text that failed to save":
  - Back saves a typed cell silently. This is checked with an intercepted POST that returns 201.
  - A PUT stubbed to return 500 keeps the text and shows "This cell could not be saved". Back then opens the dialog.
  - Stay (cancel) keeps the text.
  - Once the PUT is passed through again, Enter saves (200) and Back leaves silently.

## Relationships
The graph lists no neighbors, and the file imports nothing. At runtime it relies on the locales UI's `data-test` hooks and on the `/en/locales`, `/en/locales/dictionary` and `/es/legal` routes.

## Notes
- Each test starts with `cy.visit('/en')`, then `cy.restore()`, then another visit, so every test begins from restored state.
- The header comment says a cleared cell falls back to the language's own shipped file where it has one (Italian does). Otherwise it falls back to English. Spanish ships no file, so it falls back to English.
- Replace import affects only the selected app (Frontend). The API app's dictionary is left alone.
- The second test navigates in through the languages list's `dictionary-link`, so `cy.go('back')` stays inside the app.
