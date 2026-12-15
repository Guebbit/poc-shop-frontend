---
source: tests/e2e/specs/journeys/fr17-switch-language-mid-checkout.cy.ts
source_sha256: 2380e5b6ddf76a09b2e0742c250ddca8913faaf190814d99c5d378e072fa06c7
context_sha256: 5d2d133c5fc9025e582512fbe56ab354a6cbde59def5759c08c9c4279695787f
generated_at: 2026-12-14T14:04:09.483446+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr17-switch-language-mid-checkout.cy.ts

## Purpose
A Cypress end-to-end journey test for requirement FR17: a customer switches the app language to Italian in the middle of checkout. It verifies that the delivery method, newly added address, and order note survive the switch, that the page and URL move to Italian, and that the resulting order and its confirmation email are in Italian with the note unchanged.

## Key elements
- `// requires-module: account, cart, delivery, orders, products`: header declaring the modules the test depends on.
- `NOTE`: the delivery note text (`'Leave it with the concierge, ring twice.'`) typed into the cart and later asserted on the order.
- `describe('FR17 · ...')` with a `beforeEach` that visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Single `it` test, split into `cy.step` stages:
  1. **English:** log in as `user`, add `product.barebones` from the storefront, go to the cart, pick `shipping-method-standard`, open the address dialog and fill it (Studio, Gino Pino, Via dei Coralli 12, 00184 Roma, Italy), then type the note into `cart-notes`.
  2. **Switch:** click `language-switcher`, then `language-option-it`. Asserts `html[lang=it]`, path `/it/cart`, the shipping method still checked, the new address radio checked, and the note textarea value unchanged.
  3. **Order:** click `cart-checkout`, wait for `#order-target`, assert the path matches `/it/orders/…` and `order-notes` contains the note.
  4. **Mail:** after `idFromLocation()`, fetch the `user` account's email and wait for a mail that has template `orders.order-confirm` and is in locale `it` with the word "Ordine".

## Relationships
- `tests/support/e2e/steps.ts`: supplies the `addToCartFromStorefront`, `fillAddressDialog` and `idFromLocation` helpers.
- `scripts/e2e/mail-filters.ts`: supplies `byTemplate` and `inLocale`, combined into the predicate that selects the Italian order-confirmation mail.

## Notes
- The address dialog is modal and its scrim blocks the language switcher, so the test adds the address through the dialog, confirms the dialog is gone (`address-dialog` should not exist), and only then switches. This is the reachable form of "switch while the address dialog is open".
- The address is located after the switch by its street text inside `[data-test^=address-picker-]`, not by a fixed id.
- The checkout button is asserted not disabled before it is clicked.
- The test relies on custom Cypress commands (`cy.restore`, `cy.step`, `cy.loginAs`, `cy.goToCart`, `cy.textareaIn`, `cy.accountOf`, `cy.emailTo`) that are not defined in this file.
