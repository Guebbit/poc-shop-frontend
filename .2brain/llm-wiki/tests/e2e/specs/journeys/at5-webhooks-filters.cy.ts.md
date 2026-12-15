---
source: tests/e2e/specs/journeys/at5-webhooks-filters.cy.ts
source_sha256: 708df03f9cf3ae26cf21665cd43c975d27bdda56590c22e18746141a2b4fbccb
context_sha256: f89226a99f37e8670a72c5a7fdb440d633ef928eadfbd469fefbd1421ad031df
generated_at: 2026-12-14T13:52:14.061421+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at5-webhooks-filters.cy.ts

## Purpose
Cypress end-to-end journey "AT5 · Webhooks list filter". It creates one enabled and one paused webhook subscription, then checks that the "Status" filter on the subscriptions list shows only the matching subscriptions and that reset brings both back. The file is tagged `// requires-module: webhooks`.

## Key elements
- `describe('AT5 · Webhooks list filter')`: the only suite. Its `beforeEach` visits `/en` and calls `cy.restore()`.
- Single `it` test, "enabled and paused each show only their own subscriptions, and reset shows both":
  - Creates two sink endpoints (`/hook-at5-on`, `/hook-at5-off`) with `sinkEndpoint`.
  - Creates a subscription for each with `cy.createWebhookSubscription({ url })`.
  - Pauses the second one with `cy.apiAs('admin', 'POST', '/webhooks/subscriptions/{id}/disable')`.
  - Logs in as admin, starts network tracking, and opens `/en/webhooks/subscriptions`. It waits for at least 2 `[data-test=row-view]` rows and asserts that both ids are listed.
  - Runs three steps (`cy.step`) with the `[data-test=filter-enabled]` control, using `cy.pickOption` and `submitSearch()`:
    - "Enabled": the enabled id is listed and the paused id is not.
    - "Paused": the list equals exactly `[off.id]`. The step label says the seeded subscription drops out too.
    - Reset (`resetSearch()`): both ids are listed again.

## Relationships
- `tests/support/e2e/integrator.ts`: provides `sinkEndpoint(path)`, which returns a URL (via a promise) used as each subscription's target.
- `tests/support/e2e/steps.ts`: provides `listedIds()` (the ids currently shown in the list), `submitSearch()` and `resetSearch()`.
- The test also uses custom Cypress commands that are not defined in this file or its neighbors: `restore`, `createWebhookSubscription`, `apiAs`, `loginAs`, `trackNetwork`, `settleNetwork`, `pickOption` and `step`.

## Notes
- After reset the test asserts membership (`include.members`), not equality, because the pager decides how many items fit on one page.
- The "Paused" step uses `deep.equal`, so it relies on no other paused subscriptions existing, including seeded data.
- The test nests the `sinkEndpoint` and `createWebhookSubscription` calls in `.then` callbacks, creating the enabled and paused subscriptions one after the other.
