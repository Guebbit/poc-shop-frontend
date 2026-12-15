---
source: src/modules/stats/tests/e2e/stats.cy.ts
source_sha256: fec8620513eb14a2b182b8707dcad04f81c6d6ed78befd4de0bf854a535f4d28
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:53:45.005863+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/e2e/stats.cy.ts

## Purpose
Cypress end-to-end spec for the sales dashboard (`/en/sales/stats`), run against the real backend. It checks that the page renders its blocks, that charts can be toggled to a table view, that invalid periods are rejected client-side, and that non-admins are redirected. The figures themselves are verified in the backend, not here.

## Key elements
- **`describe('Sales dashboard')`**: the top-level suite. Its `beforeEach` visits `/en` and calls `cy.restore()` to reset state.
- **`as an administrator`**: logs in with `cy.loginAs('admin')`, visits `/en/sales/stats`, and waits for `#stats-dashboard-page`. It contains four tests:
  - **Blocks render**: `stats-sales`, `stats-products`, `stats-operations` and `stats-time-zone` exist. The time-zone element gets a 10s timeout.
  - **Chart as table**: the first `chart-block` is aliased. Clicking `chart-toggle` shows `chart-table`, and clicking it again hides the table.
  - **Impossible period**: intercepts `GET **/stats/sales*` and clicks the `stats-preset-last-7` preset. It reads `limits.maxRangeDays` from the response, types `2020-01-01` into `stats-from`, and expects `stats-period-problem` to contain "at most N days". It also expects `stats-apply` to be disabled.
  - **Preset re-reads**: clicking the preset triggers a sales request whose URL includes `from=`.
- **`as a customer`**: after `cy.loginAs('user')` and a visit to the stats page, the app lands on `#home-page` at pathname `/en`.

## Relationships
The graph lists no neighbors, so this file has no tracked dependencies. It exercises the running app: the dashboard UI (its `data-test` attributes and element IDs) and the backend `stats/sales` endpoint, which it intercepts and waits on.

## Notes
- The period limit is not hard-coded. It comes from the server's response (`limits.maxRangeDays`), so a changed limit won't make the spec stale.
- The "impossible period" test clears the input and types in two separate commands.
- Selectors use `data-test` attributes, apart from the page IDs `#stats-dashboard-page` and `#home-page`.
- `cy.restore` and `cy.loginAs` are custom Cypress commands used here but not defined in this file.
