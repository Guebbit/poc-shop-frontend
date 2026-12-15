---
source: tests/e2e/specs/journeys/fr11-one-device-two-people.cy.ts
source_sha256: ab5fed7b7a15bd69e7f1b3aeee391ca4c16a68a2df032b928213cfe96c6cd22c
context_sha256: 8962b51e2f00a5513a690aa856a94325c399e1e75638f9b8eabc05b559409f7c
generated_at: 2026-12-14T14:03:01.477247+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr11-one-device-two-people.cy.ts

## Purpose
Cypress end-to-end journey for requirement FR11, "one device, two people". It checks that when one customer logs out and a second person signs in on the same tab with no reload, the cart bar (badge, count, total) and wishlist hearts show only the second person's data. It also checks that a logout broadcast from another tab signs this tab out and clears the cart from the bar. The file is tagged `requires-module: account, cart, products, wishlist`.

## Key elements
- **Single `it` in `describe('FR11 · One device, two people')`**: the whole journey, split into `cy.step(...)` phases.
- **`beforeEach`**: visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **Phase 1**: `cy.loginAs('user')` and `addToCartFromStorefront('product.rich')`. It asserts the wishlist toggle reads "Saved", the nav badge exists, and the pinned Cart text contains a digit.
- **Phase 2**: `cy.switchUser('secondUser')`. It asserts the nav badge is gone and the pinned Cart total shows `0.00`.
- **Phase 3**: stubs `GET **/wishlist` with a 2500 ms response delay (aliased `@wishlist`). It opens the same product via `searchAndOpenProduct` and asserts the toggle reads "Save to wishlist" both before and after `cy.wait('@wishlist')`.
- **Phase 4**: `addOpenProductToCart()` for the second person, then asserts the badge shows `1`.
- **Phase 5**: `otherTab.post({ type: 'logout' })` simulates a logout in another tab. It asserts the login link is visible, the badge is gone, and `add-to-cart` is not disabled.

## Relationships
- **`tests/support/e2e/steps.ts`**: supplies the reusable steps `addToCartFromStorefront`, `searchAndOpenProduct`, and `addOpenProductToCart`.
- **`tests/support/e2e/harness.ts`**: supplies `otherTab`, which posts messages on the `session` BroadcastChannel as if from a second tab.

## Notes
- The wishlist response is delayed on purpose. The heart refetches on mount, so stale state from the first user would only be visible while the request is in flight, hence the assertion before `cy.wait`.
- The empty cart still writes a total, so the check is for `0.00` rather than for the element's absence.
- The spec posts the `logout` message itself, so it does not exercise a real second browser tab.
- The second person is the seeded `secondUser` customer.
