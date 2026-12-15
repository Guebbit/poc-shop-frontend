---
source: tests/e2e/specs/journeys/cu2-unverified-cannot-buy-yet.cy.ts
source_sha256: f94f30a76738e440fee161487f05ec3818b364b42e91f10c36d71a79d83bfd23
context_sha256: 9948f77ac4417fa50845b086776789aee720e65f0c2c734610b50a2c75a98f99
generated_at: 2026-12-14T13:56:21.970617+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu2-unverified-cannot-buy-yet.cy.ts

## Purpose
A Cypress end-to-end journey ("CU2") that checks what happens when a newly signed-up visitor tries to buy before verifying their email. The till should refuse with the API's own specific message, and the cart should survive the refusal. After the mailed verification link is used, the same cart should check out without any item being added again. It needs a mailbox (the demo outbox, or Mailpit on live). Nothing is paid.

## Key elements
- `EMAIL` / `PASSWORD`: constants for the test account. The password is chosen to clear the strength rule.
- `describe('CU2 · …')` with a single `it`, preceded by a `beforeEach` that visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The single test runs these steps in order:
  1. Skips unless a mailbox exists (`cy.skipUnlessMailbox()`). It then signs up and asserts the `verify-banner` is shown. It adds `product.barebones` to the cart.
  2. Opens the cart, picks pickup shipping and adds a billing address through the address dialog. It then clicks checkout and expects `cart-checkout-error` to contain "confirm your email address". The path stays `/cart` and the cart still has 1 item.
  3. Clicks `verify-resend` and expects the button to become disabled, which is the server's cooldown.
  4. Fetches the email with `cy.emailTo`, visits the link from `mailedLinkUrl`, submits verification, and checks the banner is gone.
  5. Returns to the cart, which still has 1 item. It selects pickup, checks out, and expects `#order-target` and exactly one `order-item-line-total`.

## Relationships
- `tests/support/e2e/steps.ts`: provides the reusable flows `signUp`, `addToCartFromStorefront` and `fillAddressDialog`.
- `tests/support/e2e/commands.ts`: provides `mailedLinkUrl`, which extracts the verification link from the email.

## Notes
- The header declares `requires-module: account, cart, delivery, inventory, orders, products`.
- The spec also calls Cypress commands (`cy.restore`, `cy.step`, `cy.goToCart`, `cy.emailTo`, `cy.skipUnlessMailbox`) without importing them, so they must be registered elsewhere in the support layer.
- The checkout click before verification uses `{ force: true }` because the "address saved" toast covers the button. A `not.be.disabled` check still guards it.
- Pickup is chosen because it needs no shipping address, but the invoice still needs a billing address. That leaves the unverified email as the only blocker.
- The cart is checked by item count before and after the refusal and verification, rather than by content.
