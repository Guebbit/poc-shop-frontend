---
source: tests/e2e/specs/journeys/op40-the-shop-in-two-languages.cy.ts
generated_at: 2026-12-14T14:17:16.131063+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op40-the-shop-in-two-languages.cy.ts

## Purpose
A Cypress end-to-end journey (OP40) covering localisation across the shop. A customer saves Italian as their language, an English-speaking warehouse user ships their order, and the shipped email must arrive in Italian (the buyer's language, not the sender's). The same test then checks that the editor's price input survives language switches, that a stale-save error is shown in Italian, and that the manager's order list is localised.

## Key elements
- `// requires-module: account, delivery, orders, products`: header declaring the app modules the spec depends on.
- `TRACKING_CODE` (`OP40-TRACK-001`): tracking code typed into the ship form.
- `TYPED_PRICE_IT` (`41,50`): Italian-formatted price the editor types and expects to be preserved verbatim.
- `switchTo(tag)`: opens `[data-test=language-switcher]`, picks `language-option-<tag>` (`en` or `it`), and asserts `<html lang>` matches.
- `describe('OP40 · …')` with a `beforeEach` that visits `/en`, calls `cy.restore()`, and visits `/en` again.
- A single `it` split into `cy.step` phases:
  1. The `user` logs in, switches to Italian and logs out.
  2. The `warehouse` user opens the `order.paidExpress` order at `/en/orders/<id>`, marks it started, ships it with the tracking code, and checks the tracking appears. It then waits for the mail to the user's address matching template `delivery.shipment-shipped` in locale `it`.
  3. The `editor` opens `/it/products/<id>/edit` for `product.inStock`, clears the price and types `41,50`, switches to `en` and back to `it`, and asserts the field value is unchanged each time. An admin then PATCHes the product's price via the API, and the editor submits the form. `product-edit-submit-error` must be visible and contain "Qualcun altro".
  4. The editor visits `/en`, the `manager` takes over, opens `/it/sales/orders`, and every `row-fulfillment-status` chip must not match the English labels (Shipped, Not started, Delivered, On hold).

## Relationships
- `scripts/e2e/mail-filters.ts`: provides `byTemplate` and `inLocale`. They are combined in the predicate passed to `cy.emailTo` to find the shipped mail by template name and locale.

## Notes
- The stale-save check uses a separate admin API PATCH to make the editor's form out of date, then submits with `form.submit()`.
- The editor leaves the dirty form by visiting `/en` rather than signing out through the menu. The inline comment says the runner accepts the browser's own prompt, while the menu sign-out would ask first.
- The localised order-list check is a negative one: it rejects the English status labels rather than asserting specific Italian text.
