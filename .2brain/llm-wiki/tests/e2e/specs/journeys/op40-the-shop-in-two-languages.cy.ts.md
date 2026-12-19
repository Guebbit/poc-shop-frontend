---
source: tests/e2e/specs/journeys/op40-the-shop-in-two-languages.cy.ts
generated_at: 2026-12-19T12:08:01.755196+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op40-the-shop-in-two-languages.cy.ts

## Purpose
A Cypress end-to-end journey (OP40) that checks the shop works in two languages. A customer saves Italian as their language, and an English-speaking warehouse user ships their paid order. The test checks that the shipped mail arrives in Italian, the buyer's language. It then checks that an editor working in Italian keeps a typed price through two language switches, gets an Italian refusal on a stale save, and that the shop manager's order list is shown in Italian.

## Key elements
- `// requires-module: account, delivery, orders, products`: header comment declaring the modules the spec depends on.
- `TRACKING_CODE` (`'OP40-TRACK-001'`): tracking code entered when shipping the express parcel.
- `TYPED_PRICE_IT` (`'41,50'`): Italian-formatted price typed into the product edit form and expected to persist.
- `switchTo(tag)`: clicks the app bar's `language-switcher`, picks `language-option-<tag>` (`en` or `it`), and asserts `<html lang>` matches.
- A single `describe`/`it` scenario. Its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again. The scenario is split into `cy.step` stages:
  1. The `user` account logs in, switches to Italian, and logs out.
  2. The `warehouse` account opens the `order.paidExpress` order at `/en/orders/<id>`. It marks the order started, opens the ship dialog, enters the tracking code and submits. It then checks that the shipment tracking shows the code. Finally it waits for an email to the buyer that matches the `delivery.shipment-shipped` template and the `it` locale.
  3. The `editor` opens `/it/products/<id>/edit` for `product.inStock`. It clears the price, types `41,50`, switches to `en` and then back to `it`, and checks the field value after each switch.
  4. Stale save: the `admin` changes the product price through the API (`PATCH /products/<id>`). The editor then submits the stale form and must see `product-edit-submit-error` containing `Qualcun altro`.
  5. The `manager` opens `/it/sales/orders`. Every `row-fulfillment-status` chip must not match the English labels Shipped, Not started, Delivered or On hold.

## Relationships
- Imports `byTemplate` and `inLocale` from `scripts/e2e/mail-filters.ts`. They are combined into the predicate that selects only the Italian `delivery.shipment-shipped` mail.

## Notes
- The spec also relies on custom Cypress commands defined elsewhere and not shown here: `restore`, `step`, `loginAs`, `logout`, `switchUser`, `subjectId`, `accountOf`, `emailTo`, `apiAs`.
- Before the manager step, the test does `cy.visit('/en')` to leave the stale form. The in-code comment says the runner accepts the browser's own prompt, while the menu sign-out would ask first with a dirty form.
- The Italian checks are assertions on specific text, such as `Qualcun altro`, or on the absence of English status labels. They depend on the current Italian copy.
- The Italian price keeps the typed text (`41,50`) across switches, while the admin's API patch uses `'123.45'`.
