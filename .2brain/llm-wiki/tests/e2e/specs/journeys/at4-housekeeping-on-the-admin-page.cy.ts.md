---
source: tests/e2e/specs/journeys/at4-housekeeping-on-the-admin-page.cy.ts
source_sha256: 4c9eceb2d3cc40fafce785759d576b66d7ab12e56e2290ea9f73554e898ed03f
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:50:33.573691+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at4-housekeeping-on-the-admin-page.cy.ts

## Purpose
Cypress end-to-end journey "AT4 · Housekeeping on the admin page". It covers an administrator who is also the installation's operator (the seeded `root` holds both memberships). The journey refreshes the admin overview, filters the platform audit trail (incidents only), and opens, reads and closes the realtime stream. It needs the operator's platform key and is tagged `// requires-module: account, observability`.

## Key elements
- `HealthLike`: the slice of `GET /observability/health` the test reads: `queues` (name, parked), `jobs` (name) and `outbox` (pending, dead).
- `OverviewLike`: the slice of `GET /observability/metrics/overview` the test reads: `figures` (key, value).
- `beforeEach`: visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Single test, "refreshes, filters the platform audit trail and drives the stream", split into `cy.step` stages:
  - **Overview refresh:** intercepts the health and overview calls, clicks `admin-overview-refresh`, and expects HTTP 200. It stores `queues`, `jobs`, `outbox` and `figures` as Cypress aliases.
  - **Figures:** the `figure-row` count equals `figures.length`, and `users.total` must be among the keys. No row's `dt` may still look like a raw key (`^[a-z-]+\.\w+$`).
  - **Queues:** the `parked-queue-row` count equals the number of queues sent.
  - **Jobs:** if none were sent, `jobs-empty` exists and no `job-row` does. Otherwise the `job-row` count equals `jobs.length`.
  - **Outbox:** `outbox-pending` and `outbox-dead` text matches the API's counts.
  - **Audit tab:** filters by action `auth.login` (every row must contain it). Then filters by `no.such.action` (no rows), and `search-reset` restores at least one row.
  - **Realtime:** on `/en/playground/realtime` it connects and expects status `open` and a `snapshot` summary. It expects no raw `pre` entries until the raw-events checkbox is checked, after which the log contains `uptimeSeconds`. It then disconnects and expects status `closed`.

## Relationships
- Imports `refuseALogin` from `tests/support/e2e/steps.ts`. The test calls it before logging in as admin so the platform audit trail has an incident (a refused login) to list.

## Notes
- The audit trail lists incidents only. That is why a refused login is made first, and why the `auth.login` filter finds rows.
- The test also relies on the custom Cypress commands `cy.restore`, `cy.loginAs` and `cy.step`. This file doesn't show where they are defined.
- The queue and job assertions compare the page against whatever the API returned. Queues exist only when the broker is enabled (`NODE_RABBITMQ_ENABLED`), which the demo backend and the live recipe leave off. Jobs depend on what has run on the stack, and a demo backend records none.
- A figure row that still shows its raw key means a label was renamed in only one repo. The backend key and the frontend `figure.<key>` label must change together.
- The filtered-list check is written as one retried `should` callback, because the list is refetched after the search press and an immediate read could see the old page.
