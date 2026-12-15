---
source: src/modules/cart/tests/e2e/actions.cy.ts
source_sha256: a93320f6aa094f553276e2c2cbc931df15a87ff232e8ab6c7a8cca7bf42a6ace
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T10:56:54.152620+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/e2e/actions.cy.ts

## Purpose
Cypress e2e spec that declares the cart module's failure scenarios and runs them through the shared `actionTable` runner. Each scenario covers a server fault on a cart action: the UI keeps the affected element, shows an error alert, and a retry succeeds.

## Key elements
- `actionTable('cart', [...])`: the only call in the file. It registers the cart's table of scenarios with the shared runner.
- **Scenario 1, failed line removal.**
  - Setup: as `user`, it clears the cart with `DELETE /cart/items`, resolves the `product.inStock` subject id, adds one unit with `POST /cart/items`, and returns `/en/cart` as the route.
  - `prepare`: waits for `[data-test=shipping-method-standard]` to exist. The shipping methods load after the lines.
  - `trigger`: clicks the first `[data-test=cart-remove]`.
  - Intercept: `DELETE **/cart/items/*`, with operation `/cart/items/{productId}`.
  - Expectations: alert `cart-line-action-error`, message "The removal failed", and `[data-test=cart-item]` still listed.
- **Scenario 2, failed add to cart.**
  - Setup: as `user`, it clears the cart and resolves the `product.inStock` id. The route is `/en/products/<id>`.
  - `trigger`: clicks `[data-test=add-to-cart]`.
  - Intercept: `POST **/cart/items`, with operation `/cart/items`.
  - Expectations: alert `add-to-cart-error`, message "The add failed", and `[data-test=add-to-cart]` still present.
- Both scenarios use `persona: 'user'` and `kind: 'row'`.

## Relationships
- Imports `actionTable` from `tests/support/e2e/action-table.ts`. That runner consumes the scenario fields (`name`, `persona`, `route`, `prepare`, `trigger`, `intercept`, `kind`, `alert`, `message`, `listed`). This file does not define how the runner uses them.

## Notes
- `route` returns a Cypress chain that resolves to the path to visit. It also seeds the state: it clears the cart first so each scenario starts from a known state.
- `prepare` is optional. Only the removal scenario defines it.
- For the add-to-cart scenario, `listed` is the trigger button itself rather than a list row.
