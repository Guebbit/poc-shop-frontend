---
source: src/modules/webhooks/tests/e2e/actions.cy.ts
source_sha256: 20f76e4c8fa553df1f57c3a8aa98e5c2089c6cf1e22c0d903bb419d2f6dd9c07
context_sha256: 85ca370da5d8e238ace299012d3845130d4478c030fa3dca3ce81c25a063b53b
generated_at: 2026-12-14T13:15:41.700008+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/e2e/actions.cy.ts

## Purpose
Cypress e2e spec that defines the webhooks module's failure scenarios and runs them through the shared `actionTable` runner. Each scenario has a request answered with a server fault. The spec checks that the UI shows the alert, keeps what the user typed, and works again once the stub is removed.

## Key elements
- `unique()`: builds a per-run name from `Date.now()` and a random number, so two specs on one backend don't collide. It is used for sink endpoint paths (`/hook-<unique>`).
- `actionTable('webhooks', [...])`: registers four rows, all with the `admin` persona:
  - **Failed create** (`kind: 'form'`): route `/en/webhooks/subscriptions/create`.
    - `prepare` fills the URL (from a sink endpoint), the description, and the `note.published` event type.
    - `prepare` then closes the picker and waits for `[role=listbox]` to be gone.
    - `trigger` submits the form.
    - It intercepts `POST **/webhooks/subscriptions`, expects the alert `webhook-create-error`, and expects the message "The create failed".
  - **Failed edit** (`kind: 'form'`): `route` creates a subscription and returns its `/edit` URL.
    - `prepare` waits for the URL field to be populated, then types a description.
    - It intercepts `PATCH **/webhooks/subscriptions/*`, expects the alert `webhook-edit-form-error`, and expects the message "The save failed".
  - **Failed delete** (`kind: 'row'`): `route` creates a subscription and returns the list page.
    - `trigger` clicks the first `row-delete` button, then the dialog confirm button.
    - It intercepts `DELETE **/webhooks/subscriptions/*`, expects the alert `webhooks-list-row-action-error`, and expects the message "The delete failed".
    - `listed: '[data-test=list-row]'` is the selector for the row that must stay listed.
  - **Slow record read** (`kind: 'slow'`): the edit page's `GET **/webhooks/subscriptions/*` is delayed.
    - The form stays closed until the read lands, and a refetch must keep the typed value.
    - The field is `webhook-description` and the typed text is "typed before the switch".
- Each `intercept` entry has `method`, `url` and an OpenAPI-style `operation` path (`/webhooks/subscriptions` or `/webhooks/subscriptions/{id}`).

## Relationships
- `tests/support/e2e/action-table.ts`: supplies `actionTable`, which consumes the row definitions (persona, route, prepare, trigger, intercept, kind, alert, message, and so on) and does the fault injection and assertions.
- `tests/support/e2e/integrator.ts`: supplies `sinkEndpoint`, which returns a URL for a webhook target. Rows use it for the subscription URL, both when typing it into the create form and when seeding subscriptions.

## Notes
- The comment in the create row says the runner reads every input on the page as the form's typed values. The `[role=listbox]` wait is there so a slow-closing picker (a checkbox per event) isn't mistaken for typing.
- `route` can be a string or a function. The edit, delete and slow rows use a function that seeds data through the backend and returns the path.
- The spec also uses the custom Cypress commands `cy.pickOption` and `cy.createWebhookSubscription`, which are not defined in this file.
- The `slow` row has no `prepare`, `trigger`, `alert` or `message`. It only needs `field` and `typed`.
