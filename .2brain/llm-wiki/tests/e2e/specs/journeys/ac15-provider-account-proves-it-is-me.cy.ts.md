---
source: tests/e2e/specs/journeys/ac15-provider-account-proves-it-is-me.cy.ts
source_sha256: a5edd372beed7f8e1bddaa994e44f617831c78565284e253290007838b6b6968
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:44:50.231932+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac15-provider-account-proves-it-is-me.cy.ts

## Purpose
Cypress journey test for AC15. An account created through a (fake) OAuth provider has no password. When checkout needs a fresh login, the re-auth dialog offers a mailed code instead, and a correct code lets the original checkout carry on. The dialog's own behaviors (send cooldown, wrong code) are covered by AC26. The test runs only in the demo build, because the fake OAuth provider exists only there.

## Key elements
- `// requires-module:` header: the modules this journey needs (account, cart, delivery, inventory, orders, payments, products).
- `PAST_CRITICAL_MS` (400,000 ms): moves the demo clock past the 300 s critical window but inside the 600 s access-token life.
- `PROVIDER_EMAIL` (`oauth.demo@example.com`): the pre-verified address the fake provider returns. The test reads the mailed code from this address.
- `describe('AC15 …')` with a `beforeEach` that visits `/en`, restores state, then visits `/en` again.
- A single `it` that runs these steps:
  1. Skips unless demo.
  2. Signs in via `[data-test=oauth-fake]`, adds `product.rich` to the cart, and picks pickup shipping. It then adds a billing address through the address dialog, because a new account has none and the invoice needs one.
  3. Moves the demo clock by `PAST_CRITICAL_MS`, clicks checkout, and expects `POST **/cart/checkout` to return 401 and `reauth-dialog` to appear.
  4. Asserts the dialog has no password field and shows the code field. It then clicks send.
  5. Types the mailed code for `PROVIDER_EMAIL` and submits. It expects `POST **/account/reauth` to return 200 and the retried checkout to return 201, then expects `#order-target` to exist.

## Relationships
- Imports `addToCartFromStorefront` and `fillAddressDialog` from `tests/support/e2e/steps.ts`. These are shared step helpers for adding a product to the cart and filling the address dialog.

## Notes
- The checkout click uses `{ force: true }` because the "address saved" toast can cover the button.
- The test waits on the same `@checkout` alias twice: first for the 401, then for the 201 retry after re-auth.
- The test also uses custom Cypress commands (`cy.restore`, `cy.skipUnlessDemo`, `cy.step`, `cy.travel`, `cy.goToCart`, `cy.typeMailedTwoFactorCode`). Their definitions are not in this file.
