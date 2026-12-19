---
source: tests/e2e/specs/journeys/fr21-signed-in-from-another-tab.cy.ts
generated_at: 2026-12-19T12:06:24.664414+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr21-signed-in-from-another-tab.cy.ts

## Purpose
A Cypress end-to-end journey for requirement FR21, "I signed in from another tab." It checks that a tab learns about a sign-in made in a second tab without reloading. Two cases are covered. A guest's cart line is merged into the customer's cart exactly once. A tab already acting as one customer becomes the second customer, with no mix of the two. The file is tagged `// requires-module: account, cart, products`.

## Key elements
- **`CartLines` interface**: the part of the `GET /cart` response the test reads, `items: { productId, quantity }[]`.
- **`beforeEach`**: visits `/en`, calls `cy.restore()`, and empties the `user` cart with `cy.apiAs('user', 'DELETE', '/cart/items')`. Any line found later therefore came from the test.
- **Test 1, "this tab becomes the customer and the guest line is merged once"**:
  - As a guest, it adds `product.inStock` to the cart from the product page.
  - It then calls `otherTab.signIn('user')`.
  - It expects `user-menu` to appear and `nav-login-link` to disappear.
  - It reads the `user` cart through the API and expects one line for the product with quantity 1.
- **Test 2, "a tab that was one customer becomes the other, never a mix"**:
  - It logs in as `user` with `cy.loginAs` and opens `/en/profile`.
  - It types a new value into the `profile-username` input.
  - It calls `otherTab.signIn('secondUser')`.
  - It expects the input to show `secondUser`'s own username, fetched from `GET /account`. The typed text must be replaced.
  - It opens the user menu and expects the second customer's email to appear in it.

## Relationships
- Imports `otherTab` from `tests/support/e2e/harness.ts`, which this spec uses to play the second tab by calling `otherTab.signIn(...)`. Per the file's header comment, the second tab does a real login whose cookies land in the browser's own jar. It then posts the `login` message another tab would send on the `session` channel.
- The spec also relies on custom Cypress commands: `restore`, `apiAs`, `subjectProduct`, `step`, `loginAs` and `accountOf`. Their definitions are not in this file.

## Notes
- Assertions use `data-test` selectors (`add-to-cart`, `nav-login-link`, `user-menu`, `profile-username`) and `[role=menu]`.
- The second tab is simulated by the test. No second browser tab is opened.
- Test 2 checks that the form shows the second customer's data. It does not check that the first customer's typed text was submitted or kept.
