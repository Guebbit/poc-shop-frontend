---
source: src/modules/webhooks/tests/e2e/webhooks.cy.ts
source_sha256: d7b229bbc17e4a751553901647bec0dd04bb25e8a47e0ed4ffc00ce9d7a9e1aa
context_sha256: f89226a99f37e8670a72c5a7fdb440d633ef928eadfbd469fefbd1421ad031df
generated_at: 2026-12-14T13:16:03.472087+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/e2e/webhooks.cy.ts

## Purpose
Cypress end-to-end spec that drives the real app to cover the admin-only webhook subscriptions module: list, create, edit, delivery log and delete. The accessibility sweep lives in a separate spec (`a11y.cy.ts`); this file covers the functional behavior.

## Key elements
- `unique()`: builds a per-run path (`/e2e-hook-<timestamp>-<random>`) so concurrent specs on the same backend don't collide. It avoids the word "dead", which the sink answers with a 503.
- `publishANote()`: creates a note with `cy.createNote()` and publishes it as admin through the API (`POST /notes/:id/publish`). This produces one `note.published` event.
- Top-level `beforeEach`: visits `/en`, calls `cy.restore()`, then runs `cy.loginAs('admin')`.
- **List** tests:
  - The page shows the `#webhooks-list-page` element and the "Webhook subscriptions" heading.
  - Clicking the URL column header sorts by it (`sort=url` in the query string). The order is the same after a reload. The test creates two subscriptions in reverse order and sets the page size to 50.
- **Create** test:
  - Fills the real form: URL, description, and the `note.published` event type.
  - Closes the multi-select with `{esc}` and submits the form.
  - Handles the one-time secret-reveal modal by ticking the "saved" confirmation and clicking continue.
  - Asserts that it lands on the detail page, that "Subscription created" shows, and that the URL is displayed.
- **Edit** test: creates a subscription through the API, edits its description in the form, checks for "Subscription updated", reloads, and checks that the new value persisted.
- **Delivery log** test:
  - Publishes a note and waits for the delivery to show up in the API.
  - Checks that the delivery row's event id matches the one the API lists.
  - Publishes a second note, clicks Refresh, and expects two rows.
- **Delete** test: opens the row's delete action, confirms in the dialog, expects "Subscription deleted", and checks that the row is gone from the list.

## Relationships
- `tests/support/e2e/integrator.ts`: provides `sinkEndpoint(path)`, which resolves a path onto the seeded sink's origin. Every subscription URL in the spec goes through it.
- `tests/support/e2e/steps.ts`: provides `eventually(fn, predicate)`, used to wait until the API lists the expected number of deliveries.

## Notes
- The spec also uses custom Cypress commands that are not imported in this file: `cy.restore`, `cy.loginAs`, `cy.apiAs`, `cy.createNote`, `cy.createWebhookSubscription`, `cy.pickOption` and `cy.step`.
- The edit form disables its fields while the subscription loads. The test waits for `not.be.disabled` before typing, because keystrokes into a disabled field are dropped.
- The multi-select stays open after one pick, so the create test closes it before submitting.
- Selectors use `data-test` attributes.
- The delivery log test relies on Refresh to read past the cache, and uses `eventually` to wait for asynchronous delivery.
