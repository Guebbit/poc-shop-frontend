---
source: src/modules/stats/tests/e2e/actions.cy.ts
source_sha256: c1255a32a826f4f70799127c9a284da87b8567ceabfeb505dfa03aae58c92eb5
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T12:53:27.995594+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/e2e/actions.cy.ts

## Purpose
Cypress e2e spec for the stats pages' failure and empty states. It declares four scenarios as data and passes them to the shared `actionTable` runner. Two scenarios check that an unreadable dashboard or product page shows one alert and recovers on reload. Two check that a period with no data shows its empty copy instead of a blank table.

## Key elements
- `actionTable('stats', [...])`: the only runtime call. It registers the four scenarios under the `'stats'` group.
- `EMPTY_PERIOD`: the period an empty response reports. It is a single day, `2026-01-01`, with `interval: 'day'` and `timeZone: 'UTC'`.
- `LIMITS`: the range caps stated beside every stats answer (`maxRangeDays: 731`, `maxBuckets: 400`).
- Scenarios. All use the `manager` persona.
  - **Dashboard read failure** (`kind: 'read'`): route `/en/sales/stats`, intercepts `GET **/stats/sales*` (operation `/stats/sales`), expects the `stats-load-error` alert.
  - **Product page read failure** (`kind: 'read'`): `route` is a function. It resolves the id with `cy.subjectId('product.rich')` and returns `/en/sales/stats/products/<id>`. It intercepts `GET **/stats/products/*` (operation `/stats/products/{productId}`) and expects `stats-load-error`.
  - **No sales** (`kind: 'empty'`): intercepts `/stats/sales` and answers with `{ period, limits, currencies: [] }`, validated against `GetSalesStatsResponse`. It expects `[data-test=sales-empty]` to show and `[data-test=sales-currency]` not to.
  - **No products sold** (`kind: 'empty'`): route `/en/sales/stats`, intercepts `GET **/stats/products*` (operation `/stats/products`) and answers with `{ period, limits, products: [] }`, validated against `GetProductStatsResponse`. It expects `[data-test=products-empty]` to show and `[data-test=products-table]` not to.

## Relationships
- `tests/support/e2e/action-table.ts`: provides `actionTable`. This file supplies only the scenario descriptors (`name`, `persona`, `route`, `intercept`, `kind`, plus `alert` or the `emptyBody`/`emptySchema`/`empty` fields). The runner handles the intercepts and assertions.

## Notes
- `route` can be a string or a function that returns a Cypress chain yielding a string (used for the product page).
- The empty-state bodies are tied to the generated response schemas (`GetSalesStatsResponse`, `GetProductStatsResponse`, imported from the generated `contracts/rest.generated/schemas.zod`), so contract changes should surface here.
- The `intercept.operation` values are OpenAPI-style paths. The product one uses the `{productId}` template.
