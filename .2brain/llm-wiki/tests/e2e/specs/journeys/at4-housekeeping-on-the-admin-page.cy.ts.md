---
source: tests/e2e/specs/journeys/at4-housekeeping-on-the-admin-page.cy.ts
source_sha256: 4c9eceb2d3cc40fafce785759d576b66d7ab12e56e2290ea9f73554e898ed03f
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-19T12:04:57.782811+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at4-housekeeping-on-the-admin-page.cy.ts

## Purpose
Cypress end-to-end journey "AT4 · Housekeeping on the admin page". It covers a tenant administrator who is also the installation operator (the seeded `root` holds both memberships). The story refreshes the admin overview, filters the platform audit trail (incidents only), and opens, reads and closes the realtime stream. It requires the operator's platform key and the `account` and `observability` modules (`// requires-module: account, observability`).

## Key elements
- `HealthLike` interface: the part of `GET /observability/health` the test reads. It holds each queue's `parked` depth, the scheduled `jobs`, and the outbox's `pending` and `dead` counts.
- `OverviewLike` interface: the part of `GET /observability/metrics/overview` the test reads. It holds `figures` as `{ key, value }`.
- `describe('AT4 · …')` with a `beforeEach` that visits `/en`, restores state, then visits `/en` again.
- A single `it` that runs these steps in order:
  1. **Refresh:** aliases the health and overview intercepts, visits `/en/admin`, clicks `admin-overview-refresh`, and checks the second health response is 200. It stores `queues`, `jobs`, `outbox` and `figures` as Cypress aliases.
  2. **Figures:** there is one `figure-row` per figure, and `users.total` must be among the keys. No row's `dt` may still show a raw key such as `users.total`. That would mean a label was renamed in only one repo.
  3. **Queues:** the `parked-queue-row` count equals the number of queues sent.
  4. **Jobs:** `job-row` count equals the jobs sent. If none were sent, `jobs-empty` must exist and no `job-row` may.
  5. **Outbox:** `outbox-pending` and `outbox-dead` show the API's numbers.
  6. **Audit tab:** opens `admin-tab-audit` and filters by action `auth.login`. Every row must then contain that text. It then filters by `no.such.action`, which must give no rows, and resets, which must bring rows back.
  7. **Realtime:** visits `/en/playground/realtime`, connects, and expects status `open` and a feed summary containing `snapshot`. Raw `pre` log entries appear only after the raw-events checkbox is checked, and they include `uptimeSeconds`. It then disconnects and expects status `closed`.

## Relationships
- Imports `refuseALogin` from `tests/support/e2e/steps.ts` and calls it first. This produces a failed login, so the operator's incident-only audit trail has something to show.

## Notes
- The page must match whatever the API returns. Queues exist only when the broker is enabled (`NODE_RABBITMQ_ENABLED`), which the demo backend and the live recipe leave off. Jobs depend on what has run on the stack, and a demo backend records none. So the assertions compare against the intercepted responses and don't use fixed counts.
- After the audit filter is submitted, the list is refetched. The row check is therefore one retried `should` callback, so it can't read the page from before the press.
- The raw-events checkbox is checked with `{ force: true }`.
- The file also uses the custom Cypress commands `cy.restore`, `cy.loginAs('admin')` and `cy.step`. They are not defined in this file.
