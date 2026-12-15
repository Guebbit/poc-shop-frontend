---
source: tests/e2e/specs/journeys/fr5-shopping-on-a-phone.cy.ts
source_sha256: d7d2806a0a91a40a99debb0d46cd96a9e897967079da99e5d79fd4eedbdc5420
context_sha256: 9cf2ff256a4a2965c60766adcf658f05a4d7b32be974ae77f08d489636052c86
generated_at: 2026-12-14T14:06:36.784797+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr5-shopping-on-a-phone.cy.ts

## Purpose
A Cypress end-to-end journey ("FR5 · Shopping on a phone") that runs the full guest-to-customer purchase flow at a 390 × 844 phone viewport with touch emulation (taps, not clicks). It checks that every step is reachable on a small screen: no sideways scrolling, the address dialog fits in the viewport, and the drawer menu carries the links the top bar drops. It is the same purchase as CU1's, but uses a seeded customer so no mailbox is needed.

## Key elements
- `// requires-module:` header: declares the modules the spec needs (account, cart, delivery, inventory, orders, payments, products).
- `DRAWER` (`#app-drawer`): selector for the navigation drawer, which the hamburger references through `aria-controls`.
- `openDrawer()`: taps the hamburger (`[aria-controls=app-drawer]`) and waits for the drawer to be visible.
- `dismissToasts()`: taps the close button on every `.v-alert` and waits until none remain. Toasts persist until dismissed and stack over the drawer's last entries on a phone.
- `fitsTheScreen(step)`: calls `cy.checkLayout` with the `phone` viewport, the checks `overflow`, `overlay-fit` and `clipped`, and `narrow: true`.
- `describe` block with a single test. Its `beforeEach` applies the phone viewport, visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The single test (`it`) walks through these steps:
  1. The guest's drawer shows login and signup.
  2. Sign in through the drawer as the seeded `user` account (`cy.accountOf('user')`).
  3. The customer's drawer shows its sections and the orders link. Tap the products link.
  4. Filter by category, open `product.rich`, and add it to the cart.
  5. In the cart, pick standard shipping and add an address through the dialog (`fillAddressDialog`). The layout is checked with the dialog open.
  6. Check out and pay with `cy.payWith('Card that pays')`. Assert the payment status is "Succeeded" and the shipping address is shown.
  7. Dismiss the toasts, log out through the drawer, and confirm the drawer offers login again.

## Relationships
- `tests/support/e2e/apply-viewport.ts`: `applyViewport('phone')` sets the phone viewport and touch emulation in `beforeEach`.
- `tests/support/e2e/steps.ts`: supplies the shared step helpers `openProductCard`, `addOpenProductToCart` and `fillAddressDialog`.

## Notes
- The spec also calls custom Cypress commands (`cy.step`, `cy.checkLayout`, `cy.restore`, `cy.accountOf`, `cy.filterByNarrowestCategoryOf`, `cy.goToCart`, `cy.payWith`, `.tap()`) that are not defined in this file, and relies on the UI's `data-test` hooks.
- After tapping Logout, the test waits for the drawer to be hidden before reopening it. A hamburger tap sent while it is still closing would toggle the drawer shut instead of opening it.
- Login uses separate `clear()` and `type()` calls on the email and password fields, and waits for the email field to be enabled first.
