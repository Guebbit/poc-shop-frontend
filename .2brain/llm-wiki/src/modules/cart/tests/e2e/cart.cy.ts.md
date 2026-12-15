---
source: src/modules/cart/tests/e2e/cart.cy.ts
source_sha256: 1c44f81dbbcc8b5bde668d569cd7f6afa30f3715bef87afe7473026f4805bac2
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:57:20.087727+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/e2e/cart.cy.ts

## Purpose
Cypress end-to-end suite for the cart page (`/en/cart`). It covers the empty state, a populated cart (viewing, quantity stepping, removing, clearing, checkout) and the guest cart.

## Key elements
- `readFirstItemQuantity` — helper that reads the "Quantity: N" label of the first `[data-test=cart-item]`, throws a descriptive error if it can't be parsed, asserts the value is a positive integer, and returns it.
- `describe('Cart')` — top-level suite. Its `beforeEach` visits `/en` and calls `cy.restore()` to reset state.
- **Empty cart** — logs in as `user`, visits the cart, and clears it through the confirm dialog if `[data-test=cart-clear]` is present. Checks the "My Cart" title, the "Your cart is empty" message, the absence of items and summary, and the "Browse products" link.
- **Cart with items** — seeds the cart through `cy.apiAs('user', 'POST', '/cart/items', …)` with `product.inStock` (quantity 2) and `product.rich` (quantity 1). The `productId`s come from `cy.subjectId`. The suite then logs in and waits up to 10s for items. Its tests cover:
  - the item list;
  - the summary (Items/Total);
  - decrease (the button is disabled at quantity 1);
  - increase;
  - removing the last item;
  - clearing the cart after confirming;
  - keeping the cart when the clear dialog is declined;
  - checkout with the `pickup` shipping method, which redirects to `/orders/<id>` and shows `#order-target`.
- **Guest cart** — with cookies cleared, `/en/cart` shows `[data-test=guest-cart]` and neither redirects nor includes `/login` in the URL.

## Relationships
No graph neighbors; the file is standalone in the dependency graph. It has no imports and runs against the app's cart page, `data-test` selectors and the `/cart/items` API.

## Notes
- The file calls `cy.restore`, `cy.loginAs`, `cy.apiAs` and `cy.subjectId`. They are not defined here, so they are presumably custom Cypress commands registered elsewhere.
- The seed leaves the basket empty, so the "Cart with items" suite builds its own state through the API to keep every case deterministic.
- Checkout uses `pickup` because it needs no address. The comment says physical goods otherwise require one to check out.
- The decrease test branches on the initial quantity: it asserts a disabled button at 1 and a decrement otherwise.
- Selectors use `data-test` attributes, and the dialog buttons are `app-dialog-confirm` and `app-dialog-cancel`.
- Text assertions are in English (`/en` locale).
