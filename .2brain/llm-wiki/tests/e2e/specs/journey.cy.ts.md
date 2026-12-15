---
source: tests/e2e/specs/journey.cy.ts
source_sha256: c58ad1856d480f4dfd5f67e9d0998052a1443102ce6d3d812629c1083d3a27d7
context_sha256: 042d87f7c5980c211c21f8d60c06e1ac027158eed1a154a28b9a8639bc1cb45c
generated_at: 2026-12-14T13:43:29.333026+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journey.cy.ts

## Purpose
A single end-to-end Cypress spec that walks through the shop as its two real users. A guest browses and meets the sign-in wall. A customer then filters, adds to cart, checks out, cancels the order, and sees stock restored. After login, every step navigates through the app UI (links and buttons, no deep `cy.visit`), so state that survives is evidence the flow shares one session. The only deliberate reload is the login. The file declares `// requires-module: cart, inventory, orders, products`.

## Key elements
- `describe('The customer journey')` holds one `it`, covering the whole guest-to-cancel flow.
- `stockBeforeBuying` is a module-level variable. The guest phase fills it with the product's `available` count, read as admin through `GET /inventory/levels/{id}` via `cy.apiAs`. The final assertion compares against it.
- `beforeEach` visits `/en`, runs `cy.restore()`, then visits `/en` again. The second visit is needed because the page booted with the old session, and the reload makes the journey start as a guest.
- Journey phases in the test:
  1. **Guest:** navigate to products, filter by `cy.filterByNarrowestCategoryOf('product.rich')`, and open the product. Assert the stock flag reads "In stock" with no digits. Assert the add-to-cart button is enabled, the "Sign in to check out" hint is shown, and the wishlist toggle is absent.
  2. **Sign in:** `cy.loginAs('user')`.
  3. **Customer:** filter again, add to cart, `cy.goToCart()`, expect one `cart-item`, then `cy.checkoutWith('standard')`. Checkout lands on the order page (`#order-target`).
  4. **Email check:** unless the `liveProfile` env is `true`, read the outbox with `cy.emailTo(seedAccount('user').email)` and assert `expectMailTemplate(email, 'orders.order-confirm')`.
  5. **Cancel:** click `order-cancel`, then the app's own dialog confirm. Expect the "Order cancelled" toast, `order-cancel` gone, and `order-reorder` present.
  6. **Recovery:** dismiss the `.v-alert` toasts, navigate back to products, reopen the product, and use `cy.apiAs` as admin to assert `available` equals `stockBeforeBuying`. The assertion is retried until the release lands.

## Relationships
- `tests/support/e2e/commands.ts`: provides `expectMailTemplate`, imported directly. It likely also defines the custom `cy.*` commands used here (`navigateTo`, `filterByNarrowestCategoryOf`, `subjectId`, `apiAs`, `loginAs`, `restore`, `goToCart`, `checkoutWith`, `emailTo`). Only the `expectMailTemplate` import is visible in this file.
- `tests/support/e2e/scenario.ts`: provides `seedAccount`, used to get the demo `user` account's email for the outbox lookup.

## Notes
- The filter state persists in the store. After navigating back to products, the list is already narrowed, so clicking the category chip again would toggle the filter off. The spec waits for exactly one row instead.
- `#product-target` exists before the product loads, so the "In stock" text is the signal that the real record has arrived.
- Stock counts are never shown to shoppers, which is why the count is read as admin through the API.
- The guest adds nothing to the cart, so the login has no guest cart to merge.
- The outbox is readable only on the demo profile, so the email check is skipped when `liveProfile` is `true`.
- Cancelling uses the app's own dialog (`app-dialog-confirm`), because Cypress auto-accepts only native browser dialogs.
- Toasts must be closed before the next navigation, because they stack over the table's action column.
