---
source: tests/e2e/specs/locale.cy.ts
source_sha256: 1f9e22f94c2ee3a3a66dbc29e562a7865bae9dd3168801cd150520f52933fb23
context_sha256: 4d12ccdc707161f014ff4cdb5f91eada693a7569d14671d98ba1b0937a34a338
generated_at: 2026-12-14T14:22:47.552924+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/locale.cy.ts

## Purpose
Cypress end-to-end spec for the locale route prefix (`/:locale/...`). Every other spec visits `/en/…`, where translated and untranslated output look identical, so a broken `loadLocale` would go unnoticed. This spec exercises the locale layer in Italian: the router's `:locale` segment, the `localeChoice` guard, the dynamic dictionary import, and `<html lang>`.

## Key elements
- **`describe('Italian locale')`**: visits `/it` pages and asserts the following.
  - The home page renders with `html[lang=it]`.
  - Legal page copy is Italian ("Note legali").
  - Login form labels are Italian.
  - Validation messages are Italian ("Controlla l'indirizzo email"). This covers the schema thunks, since schemas are module constants and a message frozen at import would stay English.
  - A validation error already on screen is re-translated when the language is switched from `/en/login` through the in-app switcher. This covers the `revalidateOn` staleness fix.
- **`describe('switching the language in place')`**: on `/en/legal`, uses `[data-test=language-switcher]` and `[data-test=language-option-it]`. It asserts that `lang` changes, the URL moves under `/it`, and the heading changes from "Legal notice" to "Note legali".
- **`describe('the saved preference')`**: covers where a language choice lives.
  - A guest's switch writes nothing to any account. A later `loginAs('user')` still lands in `en`.
  - A registered user's switch persists. After `logout()` and an English login, the user lands in `it` at `/it`. The test comments describe the persistence as a `PATCH /account` on switch, read back from the whoami.
- **`describe('a locale only the API has')`**: asserts that `language-option-es` is offered in the switcher even though the app has no `es` dictionary. The `es` language arrives through the boot manifest.
- Imports `seedAccount` and uses it to get the seed user's email.

## Relationships
- Imports `seedAccount` from `tests/support/e2e/scenario.ts`. It is used to check that the viewer chip (the seed user's email) is gone after logout.

## Notes
- The header declares `// requires-module: none`, so the spec is shell-generic and needs no product module.
- The spec relies on custom Cypress commands `cy.restore()`, `cy.loginAs()` and `cy.logout()`, which are not defined in this file.
- The product-specific half (whether `es` activates and falls back per key, using seeded data) lives in `src/modules/<name>/tests/e2e/locale.cy.ts`. It is not in this file.
- The in-place switch tests use the switcher rather than `cy.visit`. A visit reloads the page and discards the form, whereas the switcher does a `router.replace` on the same route record, so the component instance and its displayed error survive.
- Logout is confirmed by the viewer chip disappearing, which is locale-independent. Nav labels would change after the language switch.
- Most `beforeEach` hooks run `cy.visit(...)` followed by `cy.restore()`. The `saved preference` block visits again after the restore.
