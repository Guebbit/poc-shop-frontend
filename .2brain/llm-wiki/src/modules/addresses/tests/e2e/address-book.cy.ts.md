---
source: src/modules/addresses/tests/e2e/address-book.cy.ts
source_sha256: b9ced06981dbb49ad104bbccc4e02ab75615d49ad3ba106ea54f0aed1367b7d2
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:40:45.069142+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/tests/e2e/address-book.cy.ts

## Purpose
Cypress end-to-end spec for the address book on the profile page. It runs against the real API in its demo profile, so the "exactly one default address" invariant being checked is the backend's own. The specs verify that the page honours that invariant, not that the rule itself is correct (that is the backend's to test).

## Key elements
- `fillAddress(label, street)`: helper that fills the six required inputs in `[data-test=address-dialog]` and saves via `[data-test=address-save]`. The first five are text inputs, selected by index and each cleared and typed into after `should('not.be.disabled')`:
  - label (the `label` argument)
  - name (fixed as "Ada Lovelace")
  - street (the `street` argument)
  - postal code (fixed as "41121")
  - city (fixed as "Modena")

  The sixth is the country, a `v-autocomplete` (`[data-test=address-country]`). It is typed into with "Italy" and the "Italy" item is chosen from `.v-overlay-container`, rather than scrolling the list, because the ~249 ISO 3166-1 entries are not all rendered at once.
- `describe('Address book')`: `beforeEach` visits `/en`, calls `cy.restore()`, runs `cy.loginAs('user')`, visits `/en/profile`, and waits for `#profile-page` to exist.
- Test 1, "shows the seeded default and a new entry joins it without stealing the slot": asserts one seeded address and one default marker. After adding "home", it expects 2 items and still 1 default.
- Test 2, "keeps exactly one default across promote and remove": adds "office" (2 items, 1 default, still the seeded one). It then clicks `address-make-default` and checks that there is still exactly one default and that it sits on the "office" item. Finally it removes "office" and confirms in the app's dialog. It expects 1 item and 1 default to remain, so the survivor is promoted.

## Relationships
No graph neighbors; the file is self-contained and imports nothing. It interacts with the running app and API only through the browser, via `data-test` attributes in the address UI and the app dialog (`address-item`, `address-default`, `address-add`, `address-make-default`, `address-remove`, `app-dialog-confirm`).

## Notes
- The dataset seeds exactly one saved address for the demo user, so the book never starts empty. The first test asserts this.
- Removal uses the app's own confirmation dialog (`[data-test=app-dialog-confirm]`), not a browser dialog. Cypress auto-accepts only the browser's.
- The repeated `should('not.be.disabled')` before each `clear()` and `type()` guards against inputs that are temporarily disabled while the dialog loads.
- `make-default` is clicked without scoping to an item. This works because only one non-default entry (the new one) has that control at that point.
