---
source: tests/e2e/specs/journeys/at1-launch-a-new-language.cy.ts
generated_at: 2026-12-19T12:04:27.047113+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at1-launch-a-new-language.cy.ts

## Purpose
A Cypress end-to-end journey ("AT1 · Launch a new language") that follows an editor launching a new language, `de`. The editor registers German switched off and fills its dictionary three ways: one key by hand, a merging JSON import, and an inline edit. They trim it, export it, and switch it on. A guest then sees it in the switcher and reads a German string on the legal notice. Last, the fallback `en` offers no deletion and the new language is deleted. The story belongs to the `editor` role, which holds the `locales.any.*` keys. The shop half is covered by a separate `at1b-…` spec. The file is tagged `// requires-module: locales`.

## Key elements
- `TAG` (`'de'`): the language under test. The seed doesn't know it and the app ships no file for it.
- `RENAMED`: the native name `Deutsch (Deutschland)` that the editor sets later.
- `IMPORTED`: nested JSON for the import (`static-pages.legal.title` = "Impressum", `generic.reset`).
- `BY_HAND`: the single key (`generic.search`) added through the entry dialog.
- `EDITED_RESET`: the text the inline edit writes over the imported `generic.reset`.
- `LocaleRow` and `LocalesAnswer`: the slice of the `GET /locales` response the test reads.
- `offeredToGuests()`: calls the `guestApi` Cypress task against `/locales` with no session. It yields `'absent'`, `'listed-off'` or `'offered'` for `TAG`.
- `openEntriesOfNewLanguage()`: visits `/en/locales` and clicks the row's entries link, found by an `href$` selector ending in `/locales/de`. It then filters to the Frontend dictionary, so the add and import dialogs default to it.
- `downloadedExport()`: reads `<downloadsFolder>/de.json` after the export button is clicked.
- A single `describe` with one long `it`, split into stages by `cy.step(...)`:
  1. Register `de` inactive.
  2. A duplicate registration is refused in place with an "already registered" error.
  3. A guest sees `absent`.
  4. Add a key by hand.
  5. Import JSON in merge mode, which leaves 3 values.
  6. Inline edit saves on blur or Enter and shows the `entry-saved` tick.
  7. The text filter narrows the list, and the hand-made key is deleted with a confirm, leaving 2.
  8. The export deep-equals the stored data.
  9. Activate the language. A guest sees it in the switcher, and `/de/legal` shows the imported title in its `h1`.
  10. Rename, deactivate (a "Disabled" chip appears), and check visibility. Staff see a `language-draft-de` marker, and a guest sees no `de` option.
  11. Reactivate, check that `en` has no delete or deactivate button, then delete `de` and confirm the guest sees `absent`.

## Relationships
The file has no graph neighbors, and it has no imports. It relies on custom Cypress commands and tasks defined elsewhere in the e2e setup, and none of these are graph neighbors: the commands used here include `restore`, `loginAs`, `logout`, `step`, `pickOption` and `env`, and the task is `guestApi`. It drives the app through `data-test` selectors and `data-language` attributes. Its header comment mentions the editor's `locales.any.*` permissions.

## Notes
- `beforeEach` visits `/en`, calls `cy.restore()` and visits `/en` again, which resets state before the story runs.
- An editor can read inactive languages. The "not offered yet" check therefore uses the unauthenticated `offeredToGuests()` call, not the editor's own switcher.
- The import submit uses `click({ force: true })` because a toast from the previous save floats over the button.
- The file input uses `selectFile` with `force: true`.
- `data-language` sits on the row's actions cell, so name and chip assertions go through `.closest('tr')`.
- The fallback `en` has neither delete nor deactivate buttons. The test comment says the server's flags decide this.
- The final delete happens while `de` is live, and the confirm dialog names that it is live.
- One `cy.step` label ("the fallback language offers no deletion, the new one is deleted while still live") sits before steps that don't match it. The matching assertions come at the end.
