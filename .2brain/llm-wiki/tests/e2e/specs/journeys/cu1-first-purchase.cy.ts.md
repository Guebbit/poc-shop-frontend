---
source: tests/e2e/specs/journeys/cu1-first-purchase.cy.ts
source_sha256: 14417739a2a8008202e8dda78e9667597cf0e41746bef4e2cb7bd8a36dae9249
context_sha256: 6bddf11266bc331b88b438ab619e34457ccc94ba6c877537cbb0043aae431bf6
generated_at: 2026-12-14T13:53:56.734481+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu1-first-purchase.cy.ts

## Purpose
Cypress end-to-end journey "CU1 · First purchase, from nothing", tagged `@smoke`. A new visitor signs up, verifies their email through a mailed link, adds two products to the cart, adds a first address in the checkout dialog, pays by card, and then checks the order page, invoice and order mail. Its main concern is that amounts stay the same from cart to order, so every amount is compared in cents rather than as displayed text. It needs a mailbox (the demo outbox, or Mailpit on live) and declares `requires-module: account, cart, delivery, inventory, orders, payments, products`.

## Key elements
- `EMAIL` and `PASSWORD`: constants for the new account. The password meets the strength rule.
- `describe('CU1 · First purchase, from nothing', { tags: '@smoke' })`: the single suite. `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- One `it` covering the whole journey. It calls `cy.skipUnlessMailbox()` first and then runs these `cy.step` stages:
  1. **Sign up and verify:** `signUp`, check for the verify banner, `cy.logout()`, open the link from `cy.emailTo(EMAIL)` using `mailedLinkUrl`, click `verify-submit`, then `signInWith`.
  2. **Browse and add:** filter `/en/products` by the narrowest category of `product.rich`, open it and add it to the cart. Then search for `product.barebones` on a fresh list and add that too.
  3. **Checkout:** `cy.goToCart()`, expect 2 cart items, pick standard shipping, confirm the empty address picker and the billing "same" checkbox (checked), then add an address with `fillAddressDialog`.
  4. **Cart amounts:** read items, shipping and total with `centsOf`. Shipping must be greater than 0, and total must equal items plus shipping. It also checks the order-terms block links (`/terms`, `#terms-withdrawal`, `#terms-delivery`, `/privacy`), then clicks checkout.
  5. **Pay:** `cy.payWith('Card that pays')`, then expect the status "Succeeded".
  6. **Order page:** check that the order number has digits, there are 2 line totals, and both shipping and billing addresses show "Via Emilia 1". The line totals summed with `sumCents` must equal the cart items. Order shipping must equal cart shipping. The VAT rows' net and tax cells, summed, must equal items plus shipping.
  7. **Invoice:** intercept `GET **/orders/*/invoice`, click download, and expect status 200 with a `application/pdf` content type.
  8. **Order mail:** take the order id from the URL path and use `cy.emailTo(EMAIL, mail => mailMentions(mail, '/orders/<id>'))`.

## Relationships
- `tests/support/e2e/steps.ts`: provides the UI helpers `signUp`, `signInWith`, `openProductCard`, `searchAndOpenProduct`, `addOpenProductToCart`, `fillAddressDialog`, plus the money helpers `centsOf` and `sumCents`.
- `tests/support/e2e/commands.ts`: provides `mailedLinkUrl`, which extracts the verification link from the mail. Custom `cy.*` commands used here (`restore`, `step`, `logout`, `emailTo`, `skipUnlessMailbox`, `navigateTo`, `filterByNarrowestCategoryOf`, `goToCart`, `payWith`) are called without being imported, so they are presumably registered through this support layer.
- `scripts/e2e/mail-message.ts`: provides `mailMentions`, which checks that the order mail contains the order URL.
- `scripts/e2e/cents.ts`: not imported directly. Cents parsing is reached through `centsOf` and `sumCents` in `steps.ts`.

## Notes
- The cart cents values are held in a mutable `cart` object and read later inside `should`/`then` callbacks. Cypress queues the whole test body before the earlier reads run, so passing the values as bare arguments would see the initial zeros.
- The test deliberately uses two cheap lines. Standard shipping is free from 100, so a free-shipping basket would not exercise the total sum.
- Billing stays on "same as shipping", so the order shows the same address as both shipping and billing.
- The order mail is expected to link to the order and its receipt, not to attach the invoice. The PDF is issued on payment and fetched from the order page.
