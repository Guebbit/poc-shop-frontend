---
source: tests/e2e/specs/journeys/cu16-a-whole-purchase-in-italian.cy.ts
source_sha256: 6b8ae6bfa6219ea59cf79e1ca90b13b63634f7cfdb891c22dce0926d5a475c08
context_sha256: 447c0f39f3d04d3a6065e9a44d768e5bc63304aa59187a3a6e381782b457671c
generated_at: 2026-12-14T13:55:26.417005+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu16-a-whole-purchase-in-italian.cy.ts

## Purpose
Cypress end-to-end journey "CU16 · A whole purchase in Italian". A logged-in customer switches the app to Italian, buys a basket of two products large enough to show a thousands separator, pays by card, reads the order, and checks that the shop's mails arrive in Italian. It verifies that copy, money and VAT labels follow the chosen language, that amounts stay the same when compared in cents, and that mails use the language stored on the account.

## Key elements
- `// requires-module:` header: account, cart, delivery, inventory, orders, payments, products.
- `UNITS = 10`: units of each of the two products. This is the per-line ceiling, so the two lines together clear 1000. The spec accepts both grouped (`1.020,00`) and ungrouped (`1020,00`) Italian amounts, because the result depends on the browser's ICU version.
- `unspaced(text)`: strips all whitespace from a money string, so the space before `€` doesn't affect comparisons.
- `basketCents`: module-level total in cents, computed from the two products' prices × `UNITS`.
- A single `it` with `cy.step` phases:
  1. Switch language via the `language-switcher` and `language-option-it`. Asserts `html[lang=it]` and an `/it` path.
  2. Browse `product.rich` on `/it/products`, check the page is translated, and add it to the cart. Add `product.inStock` through the API at 10 units, then raise the first line to 10 clicks in the cart. Assert the Italian cart copy ("Riepilogo"), select standard shipping ("gratis oltre soglia"), and check the total's format and value.
  3. Check out and pay with "Carta che paga". Assert "Riuscito" and "Pagato".
  4. Check the Italian VAT summary ("Riepilogo IVA", "Imponibile"). The net and tax rows must sum to the item line totals.
  5. Find the mails by Italian subject ("Ordine ricevuto", "Pagamento ricevuto"). The total must be written as Italian money, and the receipt must link to `/it/orders/`.
  6. Log out and request a password reset. The `account.reset-request` mail must be in the `it` locale and link to `/it/`.

## Relationships
- `tests/support/e2e/steps.ts`: provides `addOpenProductToCart`, `openProductCard`, `shouldShowCents` and `sumCents`.
- `tests/support/e2e/commands.ts`: provides `byTemplate` and `inLocale`, the mail predicates. The spec also uses custom `cy.*` commands that are not imported here: `restore`, `loginAs`, `step`, `subjectProduct`, `navigateTo`, `filterByNarrowestCategoryOf`, `apiAs`, `goToCart`, `payWith`, `accountOf`, `emailTo`, `skipUnlessMailbox` and `logout`.
- `tests/support/e2e/security-steps.ts`: provides `requestReset`, which triggers the password-reset mail.
- `scripts/e2e/mail-message.ts`: provides `mailMentions`, which checks whether a mail contains a link or path.
- `scripts/e2e/cents.ts` and `scripts/e2e/mail-filters.ts` are listed as neighbors. The spec doesn't import them directly, so it reaches them only through the support helpers, if at all.

## Notes
- Needs a mailbox (the demo outbox, or Mailpit on live). `cy.skipUnlessMailbox()` skips the test otherwise.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again, so every run starts from restored data in English.
- Mails are found by their Italian subject on purpose: the lookup only succeeds if the mail was sent in Italian.
