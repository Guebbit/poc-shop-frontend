---
source: tests/e2e/specs/journeys/cu24-prove-you-are-human.antibot.cy.ts
source_sha256: 99b914997c7ae4ec648a3933216df39c51ef2b7f9484d1b38bd1d43a23dfce2a
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:57:13.632986+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu24-prove-you-are-human.antibot.cy.ts

## Purpose
Cypress end-to-end journey "CU24 · Prove you are human". It checks that, with a human-check provider enabled, an honest customer is not nagged on the first card attempt. The check appears only when the customer retries after a decline. A guest on the contact form sees the check from the start. A send without a token is refused, and a send with one is accepted. It runs only in the antibot shard, where the backend boots the `altcha` provider at a low cost (`scripts/e2e/antibot-backend.ts`), so a solve takes milliseconds.

## Key elements
- `TaskLike`: minimal interface (`subject`) for the tasks this story reads.
- `tasksAbout(subject)`: POSTs `/tasks/search` as `admin` with `{ text: subject }`. It returns the matching `items`, or `[]` if there are none.
- `writeToTheShop(subject)`: fills the contact form (email `cu24.guest@example.com`, subject, message) and clicks `contact-submit`. It does not touch the human check.
- The single `it` test covers two flows:
  1. **Checkout flow**
     - As `user`, add `product.rich` to the cart and pick the `pickup` shipping method (no address needed). Check out.
     - Pay with "Card the issuer declines". The panel error shows and the `human-check-altcha` widget is absent.
     - Pay with "Card that pays". The widget appears and no `payment-status` shows. The order stays `pending` via the API.
     - Call `solveHumanCheck()` and click `payment-submit`. The status shows "Succeeded", the widget disappears and the order is `paid`.
  2. **Guest contact flow**
     - Log out and visit `/en/contact`. The widget is present.
     - Sending without a token shows `contact-submit-error`. The subject stays filled and `tasksAbout` returns 0 tasks.
     - After `solveHumanCheck()`, the same send clears the subject, shows no error, and yields exactly 1 task.

## Relationships
- Imports `addToCartFromStorefront`, `idFromLocation` and `solveHumanCheck` from `tests/support/e2e/steps.ts`. These handle adding to the cart, reading the order id from the URL and solving the widget.

## Notes
- The header `requires-module` line lists the backend modules the spec needs: account, cart, delivery, tasks, inventory, orders, payments and products.
- The spec relies on custom Cypress commands (`cy.restore`, `cy.loginAs`, `cy.logout`, `cy.goToCart`, `cy.payWith`, `cy.apiAs`, `cy.textareaIn`, `cy.step`) that are not defined in this file.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The refused send is identified by a subject containing `Date.now()`, so the task lookups are unique per run.
- The module doc names the refusal code `ANTIBOT_VERIFICATION_FAILED`. The test asserts only the visible error element, not the code.
