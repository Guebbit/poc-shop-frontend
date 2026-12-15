---
source: tests/e2e/specs/journeys/at1-launch-a-new-language.cy.ts
generated_at: 2026-12-14T13:49:05.559804+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at1-launch-a-new-language.cy.ts

## Purpose
A Cypress end-to-end journey ("AT1 · Launch a new language") that follows an editor launching a new language, German (`de`), from start to finish. The editor registers it switched off and fills its dictionary three ways: one key by hand, a JSON import in merge mode, and an inline edit. They trim and export it, then switch it on. A guest then sees it in the switcher and reads a German string on the legal notice. Finally the fallback `en` has no delete option, and the new language is deleted. The shop half (a product's German text drafted while the language was off) lives in a separate `at1b-…` spec. The file is tagged `// requires-module: locales`.

## Key elements
- `TAG`, `RENAMED`, `IMPORTED`, `BY_HAND`, `EDITED_RESET`: fixture constants for the language tag, the renamed native name, the imported nested JSON (`static-pages.legal.title`, `generic.reset`), the hand-made key (`generic.search`), and the inline-edit text.
- `LocaleRow` / `LocalesAnswer`: types for the slice of `GET /locales` that the story reads.
- `offeredToGuests()`: calls the `guestApi` Cypress task against `/locales` with no session. It yields `'absent'`, `'listed-off'` or `'offered'` for `de`.
- `openEntriesOfNewLanguage()`: visits `/en/locales`, clicks the row's entries button by its `href$` attribute selector, and filters to the Frontend dictionary so the add and import dialogs default to it.
- `downloadedExport()`: reads `<downloadsFolder>/de.json` after the export button is clicked.
- A single `it` inside `describe('AT1 · Launch a new language')`, split into `cy.step(...)` stages:
  - register `de` inactive;
  - a duplicate tag is refused in place ("already registered");
  - a guest isn't offered it;
  - add a key by hand;
  - import JSON in merge mode (the hand-made key is kept, 3 entries);
  - inline edit, saved on blur, shown with a tick;
  - text filter, then a confirmed delete of the hand-made key;
  - the export deep-equals the stored dictionary;
  - activate it, then a guest switches to `de` and `/de/legal` shows the imported title;
  - rename it, deactivate it, check the "Disabled" chip, and check it appears as a draft only to staff;
  - reactivate it;
  - `en` has no delete or deactivate button;
  - delete `de` while it is live, and confirm a guest sees it as `absent`.
- `beforeEach`: visits `/en`, calls `cy.restore()`, then visits `/en` again.

## Relationships
No graph neighbors. The spec calls custom Cypress commands (`cy.restore`, `cy.loginAs`, `cy.logout`, `cy.step`, `cy.pickOption`, `cy.env`) and the `guestApi` task, all defined elsewhere and not visible here. It drives UI elements through `data-test` attributes.

## Notes
- The role is the editor, who holds the `locales.any.*` keys (`contracts/authorization-keys.generated.yaml`), not the admin. Editors can also read inactive languages. For that reason "not offered yet" is checked as a guest through the public API, not from the editor's own switcher.
- `de` is chosen because the seed doesn't contain it and the app ships no file for it.
- The import submit click uses `{ force: true }` because the toast from the previous save floats over the button.
- `data-language` sits on the actions cell, so row text and chip assertions use `.closest('tr')`.
- Two `cy.step` labels don't match the actions that follow them. The "fallback language offers no deletion…" step is followed by the rename and deactivate steps, and the `en` no-delete assertions come only at the end. The source's comment says "The server's flags decide" whether a row shows delete or deactivate.
