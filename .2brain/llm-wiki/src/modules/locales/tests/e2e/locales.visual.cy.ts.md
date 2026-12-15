---
source: src/modules/locales/tests/e2e/locales.visual.cy.ts
source_sha256: 7f3e416af6a0351294ec0f8aeb0e05abda52c50542c83099ceeb5ace151888bb
context_sha256: 1dc013d72030c971afe80bf9cc359259eb0933741b0c49fe4960d8397bf25e10
generated_at: 2026-12-14T11:26:47.248887+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/e2e/locales.visual.cy.ts

## Purpose
Cypress visual-regression spec for the `locales` module. It declares the module's screens and their "ready" selectors to the shared `sweepVisual` runner. The runner visits each screen and diffs a screenshot against its stored baseline. It is not part of `npm run complete`. Run it with `npm run test:e2e:visual`. Re-record baselines with `npm run test:e2e:visual:update`, and only after looking at the diff image.

## Key elements
`sweepVisual('locales', [...], 'admin')` is the only call. It passes the module name, a list of screens, and the role `'admin'`. The screens are:
- **`locales-list`** (tuple form): `/en/locales`, ready on `[data-test=list-row]`.
- **`locales-dictionary`** (tuple form): `/en/locales/dictionary`, ready on `[data-test=dictionary-missing-count]`.
- **`locale-entries`** (object form): `/en/locales/it`, ready on `[data-test=list-row]`. It redacts the "Updated" column (`#locale-entries-page tbody td:nth-child(4)`) because that value is this run's boot time.
- **`entity-translations`** (object form with `prepare`): the generic translation page needs a real note id, so it has no static path.
  - `route` (`/en/locales`) and `readySelector` (`[data-test=list-row]`) only get the sweep past its own list-row wait.
  - `prepare` creates a note with `cy.createNote()` and seeds an `it` translation, `'Titolo di prova'`, with `cy.seedNoteTranslations`. It then visits `/en/locales/translations/note/${id}`. Finally it waits for `[data-test=translation-tabs]` to exist and `h1` to be visible, then calls `cy.settleNetwork()`.
  - It redacts `[data-test=entity-subject]`, because the note id in the subject line changes every run.

## Relationships
- Imports `sweepVisual` from `tests/support/e2e/visual-sweep.ts`. That runner supplies the visiting, ready-wait, freeze, snapshot and baseline-diff behavior. This file supplies only data and the `prepare` hook.
- `prepare` uses the custom Cypress commands `createNote`, `seedNoteTranslations` and `settleNetwork`. They are defined elsewhere and are not visible in this file.

## Notes
- Ready selectors point at data rows or counts, not the page shell. The shell exists before the API answers, so a baseline of the loading state would be stable, meaningless and never fail.
- For the dictionary board, the header counts arrive with the last language's baselines, well after the first row. Waiting on a row would capture half-computed counts, so it waits on the missing-count element.
- For `entity-translations`, `prepare` repeats the ready/settle wait against the real target page. It runs before the runner's freeze and snapshot.
- Redactions mask values that change every run (timestamps, generated ids). Without them the baselines would never match.
