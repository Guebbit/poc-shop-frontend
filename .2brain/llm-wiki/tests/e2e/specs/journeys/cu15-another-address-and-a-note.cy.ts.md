---
source: tests/e2e/specs/journeys/cu15-another-address-and-a-note.cy.ts
source_sha256: 08b4bea5aa9bb58e6aa9a25e690ce42bd6df9ec08d20ccb8bf4399e6d4f87c0a
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:55:15.987518+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu15-another-address-and-a-note.cy.ts

## Purpose
A Cypress end-to-end journey (CU15) covering checkout when the customer already has one saved address. They add a second address at checkout, ship there, bill the first address, and leave a note for the shop. The test checks that the order freezes the chosen addresses and note, that the profile shows the shared address book, and that an admin can read the note and addresses on the same order. Nothing is paid.

## Key elements
- `// requires-module:` header: declares the modules the journey needs (account, cart, delivery, inventory, orders, products).
- `NOTE`: the delivery note text typed into the cart and asserted later.
- `describe` / `it` (single test): the whole journey. A `beforeEach` visits `/en`, restores state, then visits `/en` again.
- Journey steps:
  1. Log in as `user`, add `product.barebones`, open the cart, and pick the `standard` shipping method.
  2. With one address saved, assert the address picker has one radio, the empty state is absent, and the add button is present. Open the dialog and fill in the "Studio" address (Via dei Coralli 12, Roma).
  3. Assert the picker now has two radios and the new address is checked.
  4. Assert billing is "same as shipping" by default. Then select the original address (Via Pino 7) as the billing address.
  5. Type the note, check out, and assert the order page shows the shipping address, billing address, and note. Shipping must not contain "Via Pino 7". Billing must contain "Via Pino 7" and not "Via dei Coralli 12".
  6. Read the order ID from the URL. Check that the profile (`/en/profile`) lists 2 `address-item`s. Switch to `admin`, open `/en/orders/<id>`, and assert the note and both addresses.

## Relationships
Imports three helpers from `tests/support/e2e/steps.ts`:
- `addToCartFromStorefront`: puts the product in the cart.
- `fillAddressDialog`: fills in the address dialog.
- `idFromLocation`: extracts the order ID from the post-checkout URL.

## Notes
- Elements are located by `data-test` attributes. The address radios use `address-picker-<id>` and the billing radios use `billing-address-picker-<id>`. Because the ids are not known in advance, the test picks them by prefix selector plus visible text.
- The billing picker is not changed by adding an address to the shipping picker.
