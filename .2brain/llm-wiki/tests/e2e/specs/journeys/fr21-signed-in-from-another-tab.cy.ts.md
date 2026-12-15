---
source: tests/e2e/specs/journeys/fr21-signed-in-from-another-tab.cy.ts
generated_at: 2026-12-14T14:05:17.172212+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr21-signed-in-from-another-tab.cy.ts

## Purpose
A Cypress end-to-end journey for requirement FR21, "I signed in from another tab". It checks that an open tab notices a sign-in made in a second tab without a reload. A guest's cart line is merged into the customer's cart exactly once. A tab already acting as one customer becomes the second customer when a second tab signs in as them, with no mixing of the two. The file declares `// requires-module: account, cart, products`.

## Key elements
- `CartLines` interface: the part of the `GET /cart` response the test reads (`items` with `productId` and `quantity`).
- `beforeEach`: visits `/en`, calls `cy.restore()`, then clears the `user` cart with `cy.apiAs('user', 'DELETE', '/cart/items')`. This way a line only exists if the test put it there.
- Test 1, "this tab becomes the customer and the guest line is merged once":
  - A guest adds `product.inStock` to the cart.
  - `otherTab.signIn('user')` runs.
  - The test expects `user-menu` to appear and `nav-login-link` to disappear.
  - A `GET /cart` as `user` must show exactly one line for that product, with quantity 1.
- Test 2, "a tab that was one customer becomes the other, never a mix":
  - The tab logs in as `user` and opens `/en/profile`.
  - The test types a new value into the username field.
  - `otherTab.signIn('secondUser')` runs.
  - The username field must then equal the second user's own `GET /account` username.
  - The user menu must contain the second user's email.

## Relationships
- Imports `otherTab` from `tests/support/e2e/harness.ts`. `otherTab.signIn(...)` plays the second tab. According to the file's header comment, it performs a real login whose cookies land in the browser's jar. It then posts the `login` message on the `session` channel.

## Notes
- The second tab is simulated. No second browser tab is opened.
- The file also relies on custom Cypress commands (`cy.restore`, `cy.apiAs`, `cy.subjectProduct`, `cy.step`, `cy.loginAs`, `cy.accountOf`) whose definitions are not in this file.
- Selectors rely on `data-test` attributes: `add-to-cart`, `nav-login-link`, `user-menu`, `profile-username`.
- The second test checks that unsaved typed input in the profile form is replaced by the new customer's data.
