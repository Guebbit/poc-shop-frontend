---
source: src/modules/locales/tests/e2e/roles.cy.ts
source_sha256: 007420fe357b1b4463d69d63b68d5947522b7925e21544630f890251fde35ecb
context_sha256: d3b9fdbd1aaf4586ad3d85087598aa4466738aa4261861580ddc6cf9e8ae15e2
generated_at: 2026-12-14T11:26:52.757057+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/e2e/roles.cy.ts

## Purpose
Cypress e2e spec that checks who may open the language (locales) pages. It runs a role sweep: each persona visits the listed pages and buttons, and the browser's behavior must match what that persona's own permission rules say. It sits inside the locales module so that deleting the module also deletes its sweep.

## Key elements
- `sweepRoles('locales', [...])`: the only call in the file. It passes the module name and a list of cases to the shared helper.
- Case fields seen in the list:
  - `name`: label for the case.
  - `route`: a path string, or a function that returns a path.
  - `can`: a `[action, subject]` permission pair.
  - `pageRoot`: the selector of the page's root element.
  - `menuHref` (optional): a menu link href.
- Cases:
  - **languages**: `/en/locales`. Needs `update Locale`. Menu href `/en/locales`. Page root `#locales-list-page`.
  - **dictionary**: `/en/locales/dictionary`. Needs `update Locale`. Page root `#locales-dictionary-page`.
  - **entries of a language**: `/en/locales/en`. Needs `update Locale`. Page root `#locale-entries-page`.
  - **entity translations**: the route is built at run time. `cy.createNote()` creates a note, then the route becomes `/en/locales/translations/note/${id}`. Needs `read Translation`. Page root `#entity-translations-page`.

## Relationships
- Imports `sweepRoles` from `tests/support/e2e/role-sweep.ts`. That file holds the helper logic, and this file holds only the case list, as the header comment says.

## Notes
- The "entity translations" case is the only one that needs `read Translation` instead of `update Locale`. It is also the only one with a dynamic route, and it relies on the `cy.createNote` custom command.
- Only the "languages" case sets `menuHref`.
- All routes use the `/en` locale prefix.
- The relative import climbs five directories to reach the repo-level `tests/` folder.
