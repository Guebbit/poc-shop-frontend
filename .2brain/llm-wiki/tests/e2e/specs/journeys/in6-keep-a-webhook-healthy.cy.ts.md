---
source: tests/e2e/specs/journeys/in6-keep-a-webhook-healthy.cy.ts
source_sha256: f76d2592cb29097c8a2a71cb09d759f659d763c51f84a56aca89d44a49f737b3
context_sha256: f89226a99f37e8670a72c5a7fdb440d633ef928eadfbd469fefbd1421ad031df
generated_at: 2026-12-14T14:08:46.899314+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/in6-keep-a-webhook-healthy.cy.ts

## Purpose
Cypress end-to-end journey "IN6" that walks the manager role through the full lifecycle of a webhook subscription in the UI. The steps are: create it, rotate and remove signing secrets, pause and resume it, check that it receives or skips deliveries, and delete it. It requires the `account`, `notes` and `webhooks` modules. It runs as the manager on purpose, to show that webhooks are not an admin-only feature.

## Key elements
- `endpoint` — module-level string holding a per-run unique address. It is set in `beforeEach` from `sinkEndpoint('/in6-<timestamp>')`, a path on the seeded receiver's origin, which is the one address the SSRF guard exempts.
- `REFUSED_ADDRESS` — the text (`cannot be a webhook target`) expected when the SSRF guard rejects a private address.
- `submitTheCreateForm(address)` — clears and types the URL field, then submits the form.
- `readAndDismissTheSecret()` — reads the one-time secret from the reveal, asserts it matches `/^whsec_/`, ticks the "saved" checkbox, continues, and yields the secret.
- `describe` / single `it` — one long scenario, split with `cy.step` markers:
  1. A plain-http address is refused (`must use https`). A private `https://10.0.0.1` address is refused with the SSRF message. No secret reveal appears.
  2. A safe address is accepted and its secret is shown once, with one secret row and the secret text absent from the page afterwards.
  3. Rotating shows a different second secret and leaves two rows. The old row says when it stops signing, and the newest row is marked "Current".
  4. Removing the old secret leaves one row, and the last secret has no remove button.
  5. The admin sees the subscription through an API call as admin to `/webhooks/subscriptions`.
  6. The manager pauses it through the detail page. The list's `filter-enabled` finds it under Paused and not under Enabled.
  7. While it is off, a note is published. The seeded subscription gets a new delivery and this one has 0.
  8. Re-enabled, the next note produces exactly one delivery row. The deliveries page is filtered by subscription, and its event is `note.published`.
  9. The status filter is checked against the status the row actually shows (`data-status`), and the opposite status yields no rows.
  10. The manager deletes it from its detail page and it disappears from the list.

## Relationships
- `tests/support/e2e/integrator.ts` — supplies the domain helpers: `sinkEndpoint` (unique receiver URL), `seededSubscription`, `deliveriesOf` (delivery rows for a subscription), `publishNote` (triggers the event), and `setEnabledOnTheDetailPage` (toggles a subscription from its page).
- `tests/support/e2e/steps.ts` — supplies `eventually`, which polls a getter until a predicate holds. It is used to wait for asynchronous deliveries.

## Notes
- `beforeEach` visits the app, restores state, then visits again before computing the endpoint.
- Whether the receiver accepts a delivery depends on the profile, so the status-filter check derives the "own" and "other" status from the row instead of hard-coding `succeeded`.
- Secrets are asserted absent from the page body after being dismissed, which verifies they are shown only once.
