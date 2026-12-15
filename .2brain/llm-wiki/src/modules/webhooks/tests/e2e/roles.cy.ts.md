---
source: src/modules/webhooks/tests/e2e/roles.cy.ts
source_sha256: 8b60d09ae4f226eeed0cc5c693b76257425cb3b231595c9467f5e5ccf4393b21
context_sha256: d3b9fdbd1aaf4586ad3d85087598aa4466738aa4261861580ddc6cf9e8ae15e2
generated_at: 2026-12-14T13:15:47.782837+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/e2e/roles.cy.ts

## Purpose
Cypress end-to-end spec that checks who may open the webhook pages. Each persona visits the pages and buttons listed here, and the browser's behavior must match what that persona's own permission rules say. The file sits inside the webhooks module so that deleting the module also deletes its role sweep. It is only the case list. The logic lives in the shared helper.

## Key elements
- `sweepRoles('webhooks', [...])` is the only call. It is imported from the shared helper and given the module name and an array of page cases.
- Case fields:
  - `name`: label for the case.
  - `route`: the page URL.
  - `can`: a `[action, subject]` permission pair.
  - `menuHref`: optional. Present on the list and deliveries cases only.
  - `pageRoot`: the selector of the page's root element.
- Cases:
  - `subscriptions`: `/en/webhooks/subscriptions`. Requires `read` on `WebhookSubscription`. Has a menu link. Page root is `#webhooks-list-page`.
  - `subscription create`: `/en/webhooks/subscriptions/create`. Requires `create` on `WebhookSubscription`. No menu link. Page root is `#webhook-create-page`.
  - `deliveries`: `/en/webhooks/deliveries`. Requires `read` on `WebhookSubscription`. Has a menu link. Page root is `#webhook-deliveries-page`.

## Relationships
- It imports `sweepRoles` from `tests/support/e2e/role-sweep.ts`, using a relative path five levels up. The helper owns the persona iteration and the assertions. This file only supplies data.

## Notes
- The deliveries page is gated on `read` for `WebhookSubscription`, the same permission as the subscriptions list. No separate delivery subject is used.
- Routes are hard-coded under the `/en/` locale prefix.
- Adding or changing a webhook page's access means editing this case list.
