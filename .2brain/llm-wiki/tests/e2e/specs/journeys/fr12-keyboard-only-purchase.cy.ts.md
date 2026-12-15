---
source: tests/e2e/specs/journeys/fr12-keyboard-only-purchase.cy.ts
source_sha256: 69c4473f89a733e743189832009462a981109291aaf7535edef8940b9add3174
context_sha256: d8b9626616ea46ebd1eae07a317de0a5e193c9a12864429e89e82fb2369904fe
generated_at: 2026-12-14T14:03:17.309832+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr12-keyboard-only-purchase.cy.ts

## Purpose
A Cypress end-to-end journey (FR12) that completes a whole purchase without the mouse. It goes from the header's Products link to a canceled and refunded order. Every control is reached with Tab or Shift+Tab and worked with Enter, Space, arrow keys or Escape. It proves that each control is reachable by keyboard. It also proves the two dialog contracts: a dialog takes focus in, keeps it inside, and returns it to the opener on Escape. The file declares `requires-module: account, cart, orders, payments, products`.

## Key elements
- `MAX_PRESSES` (60): the most key presses allowed to reach one control.
- `Target`: a type for a function that returns a Cypress chainable yielding the target element.
- `describeFocus(element)`: describes the focused element (tag plus `data-test`, `href` or class) for failure trails.
- `focusVia(label, target)`: the core helper.
  - It looks the target up again on every press, because the page re-renders.
  - It presses Tab if the control comes later in the document and Shift+Tab if it comes earlier, using `cy.realPress`.
  - It throws with the recent focus trail after more than `MAX_PRESSES` presses.
  - The control itself must be the focused element, not a wrapper.
- `enterOn(selector)`: reaches the first visible match with `focusVia`, then presses Enter.
- `focusIsIn(selector)`: asserts that focus is inside the `.v-overlay__content` ancestor of the dialog selector.
- The single test, `buys, pays for and cancels an order without the mouse`, runs these steps:
  1. Empty the `secondUser` address book through the API, log in, and open Products from the header nav.
  2. Open the narrowest category chip of `product.rich`, expanding "Show all" if present, then open the product card.
  3. Add to cart, then open the cart from the pinned bar button.
  4. Choose the standard shipping method with Space.
  5. Open the address dialog and check focus entry and Escape return. Reopen it, fill the fields with `realType`, pick Italy with ArrowDown and Enter, and save.
  6. Choose the card payment method, then press Place order.
  7. Choose "Card that pays" from the select with Home and ArrowDown, then submit and expect "Succeeded".
  8. Open the cancel dialog and check that Tab keeps focus inside it. Escape returns focus to `order-cancel`. Reopen it, confirm, and expect payment status "Refunded" after a reload.

## Relationships
The listed neighbor, `src/modules/locales/tests/languages-list-actions.spec.ts`, is not imported or referenced by this file. The page content shows no direct interaction with it. The spec relies on the app's `data-test` selectors and on the API endpoints it calls (`/account/addresses`, `/cart/items`).

## Notes
- Sign-in is the only step that uses the ordinary flow, because the form is not what the story tests.
- The seeded address book is emptied through the API so that the checkout offers the address dialog.
- `describeFocus` casts to `HTMLElement` instead of using `instanceof`, because the app runs in another window's document.
- The test waits for the country options to be visible before pressing ArrowDown, because a list that is still fading in cannot take focus.
- The payment select comment says Vuetify 4.3 opens on the selected item, which is why the test presses Home first and then counts down.
- The refund arrives a beat after the cancel, since the payments module answers it. The test therefore reloads and waits up to 20 s for "Refunded".
