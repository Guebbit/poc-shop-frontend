---
source: tests/e2e/specs/journeys/ac11-i-moved-house.cy.ts
source_sha256: 3f7dbf60a8f5f07127f780e993c7c7da75c7a78bb9c88a5f46861beda363dfa8
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:43:55.951879+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac11-i-moved-house.cy.ts

## Purpose
A Cypress end-to-end journey ("AC11 · I moved house") checking that the address book has a single source of truth. Changes made in the profile (edit, add, set default, remove) are what the checkout address picker reads, and an address added from checkout becomes the selection. No payment happens. The file declares `// requires-module: account, cart, delivery, inventory, products`.

## Key elements
- `EDITED_STREET` is the constant `'Via Nuova 99'`. The existing address is edited to this street, and later assertions check that it appears.
- `describe('AC11 · I moved house')` has a `beforeEach` that visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The single `it` runs the whole story in `cy.step(...)` stages:
  1. Log in as `user`, open the profile via the menu, and edit the one existing address. Its label becomes `casa`, and the street is `EDITED_STREET`.
  2. Add a second address (`ufficio`, Bologna) with the "set default" checkbox ticked. The test then expects 2 items and exactly one default marker, on `ufficio`.
  3. Add `product.barebones` to the cart and go to the cart. Choose the standard shipping method. Check that the picker pre-selects the new default (`Via del Lavoro 3`) and does not select the edited address.
  4. Back in the profile, remove both addresses (confirming the dialog each time). Check that `addresses-empty` is shown.
  5. Return to the cart. Check that `address-picker-empty` is shown and `cart-checkout` is disabled. Add an address (`nuova`, `Via Appia 1`, Roma) via `address-picker-add`. Check that it is checked and checkout is enabled.

## Relationships
- Imports `addToCartFromStorefront` and `fillAddressDialog` from `tests/support/e2e/steps.ts`. These handle adding a product to the cart and filling the address dialog fields (label, fullName, street, zip, city, country).

## Notes
- Selectors rely on `data-test` attributes, including prefix matches such as `[data-test^=address-picker-]`.
- Removal always clicks the `first()` `address-remove` button, and a count assertion follows each click.
- The test assumes the logged-in `user` starts with exactly one saved address.
- The file also calls custom Cypress commands (`cy.restore`, `cy.step`, `cy.loginAs`, `cy.navigateViaMenu`, `cy.goToCart`) that are not defined in this file.
