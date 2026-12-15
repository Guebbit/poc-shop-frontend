---
source: src/modules/cart/tests/e2e/roles.cy.ts
source_sha256: 25d3c8a1a1227f82f9fc09b7bad4cece75963ca4190373147acd9c2d7c79185f
context_sha256: d3b9fdbd1aaf4586ad3d85087598aa4466738aa4261861580ddc6cf9e8ae15e2
generated_at: 2026-12-14T10:57:48.669449+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/e2e/roles.cy.ts

## Purpose
Cypress end-to-end spec that checks who may open the cart. Each persona is walked through the listed pages, and the browser's behavior must match what that persona's own rules say. It sits inside the cart module so that deleting the module also deletes its sweep.

## Key elements
- `sweepRoles('cart', [...])`: the only call in the file. It runs the role sweep for the `cart` module over the case list.
- Case list: one entry, `name: 'cart'`, `route: '/en/cart'`, `pageRoot: '#cart-page'`.

## Relationships
- Imports `sweepRoles` from `tests/support/e2e/role-sweep.ts`, which is the shared helper. This file supplies only the case list, and the helper does the sweeping.

## Notes
- To cover more cart pages or buttons, add entries to the case array. The module doc says the pages and buttons are listed there.
- The route is locale-prefixed (`/en/cart`).
