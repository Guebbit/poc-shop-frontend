---
source: tests/support/e2e/steps.ts
source_sha256: 5734c2253ecf0dc66f621e447bfed71d4a1841a842764b0d64cb76e616ae562f
context_sha256: c8b77eaf6e8c663f0def6f7476e6764c627f11dcfab87a4e30080eb2854ff1f8
generated_at: 2026-12-14T14:29:24.486518+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/steps.ts

## Purpose
A shared library of Cypress step helpers that several end-to-end journeys walk identically: driving the storefront to put a seeded product in the cart, filling the address, signup and login forms, reading money off the screen, and placing or shipping orders. They are plain functions over `cy`, not custom commands, so a journey reads `addToCart('product.rich')` and it is clear the storefront is being driven. A story's own steps stay in its spec. Only steps that two stories do identically live here.

## Key elements
- **Money reading**: `centsOf(selector)` reads once and yields the cents. `shouldShowCents(selector, check)` retries until the assertion passes, for totals that move after a debounced click. Both use `cents`, which the file also re-exports along with `sumCents`.
- **Product navigation**: `openProductCard(name)` clicks the card link by the product's id. `searchAndOpenProduct(name)` types the product's API-read title into the search box and submits with Enter, then opens the card. `addOpenProductToCart()` adds the product on the current page and waits on a uniquely aliased `POST **/cart/items` intercept, asserting a 2xx status. `addToCartFromStorefront(name)` chains the whole path. It uses the narrowest category chip if the product has categories, and the search box otherwise.
- **Forms and sessions**: `fillAddressDialog(address)`, `fillSignupForm`, `signUp`, `submitLoginForm` and `signInWith`. `signInWith` is for accounts a journey created itself. `cy.loginAs` covers seeded accounts.
- **Order helpers**:
  - `shipTheOpenGroup(trackingCode?)` ships all remaining items in one shipment through the Ship items dialog.
  - `checkoutAs(role, body)` reads `GET /cart`, then calls `POST /cart/checkout` with `expectedTotal` built from the cart summary.
  - `idFromLocation()` returns the last path segment of the URL.
  - `orderNumberShown()` returns the last word of the `order-number` text.
- **Audit**: `refuseALogin()` makes one audit incident by sending a wrong-password `POST /account/login` as the demo `user` account, with `failOnStatusCode: false`.
- **Polling**: `eventually(read, isDone, attemptsLeft)` re-reads every half a second, up to `EVENTUALLY_ATTEMPTS` (20) reads, for consequences that arrive through backend events. It yields the last read either way, so the caller's assertion reports the state it gave up on.
- **Constants**: `GUEST_CART_KEY` (`'guest-cart'`) and `GUEST_MERGE_ATTEMPT_KEY` (`'guest-cart-merge-attempt'`) are the `localStorage` keys for the guest cart and its unanswered merge.

## Relationships
- Imports `cents` from `scripts/e2e/cents.ts` and re-exports `cents` and `sumCents`. It also imports `mailAbout` from `scripts/e2e/mail-filters.ts` and the `MailedEmail` type from `scripts/e2e/mail-message.ts`, and `content-disposition`'s `parse`. The visible part of the file does not show where these are used.
- Imports `E2ERole` from `../scenario-description` and `requestAsDevice`, `Device` and `DeviceResponse` from `./harness`.
- Used by the Cypress specs in the neighbor list: `tests/e2e/specs/commerce.cy.ts`, `harness.cy.ts`, the `journeys/ac11`–`ac15` specs, and the module specs for observability (a11y), orders (held accounts) and webhooks.

## Notes
- The helpers call custom Cypress commands (such as `cy.subjectProduct`, `cy.apiAs` and `cy.navigateTo`) that are defined outside this file.
- `addOpenProductToCart` gives every call its own alias via a module-level counter. A re-registered alias keeps its old routes, and `cy.wait` would then yield an earlier add's response.
- `fillAddressDialog` addresses the five text inputs by position, because the dialog is shared with the profile and its inputs have no `data-test`. The country is a `v-autocomplete`: the helper types into it, then clicks the first option in the overlay.
- `fillSignupForm` checks the required terms checkbox specifically, because an optional analytics checkbox shares the form.
- `submitLoginForm` waits for the URL to leave `/login`, so a later click can't be overwritten by the redirect.
- `openProductCard` expects the product to already be in the list, so filter first.
