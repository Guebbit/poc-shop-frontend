---
source: tests/support/e2e/umami.ts
source_sha256: c51845002f42c7ca0ee72681e66107df4b1ff66369703e3a336a375cc710339c
context_sha256: 50b48649df9c1b9ec8b347ae3b2a4aa283080c4f6a6e9934fba15c76e9262d93
generated_at: 2026-12-14T14:30:15.502155+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/umami.ts

## Purpose
Cypress helpers for reading Umami's own API from a spec: log in, count what the website recorded since a given moment, and wait for fire-and-forget writes to become readable. It exists because only a live run, with a real Umami that both trackers point at, can answer "how many rows exist", and neither repo's own suite can.

## Key elements
- `UmamiSession` (interface): `{ url, websiteId, token }`. It is passed around as a value because `allowCypressEnv: false` makes `Cypress.env()` unavailable, and `cy.env()` is a command that is only readable inside a test.
- `INGEST_TIMEOUT_MS` (20 000) and `POLL_INTERVAL_MS` (1000): the default polling deadline and the pause between polls.
- `umamiSession()`: reads `umamiUrl`, `umamiWebsiteId`, `umamiUser` and `umamiPassword` via `cy.env`, then POSTs to `/api/auth/login` and yields a `UmamiSession`. The defaults match the backend compose stack: `http://localhost:3080`, website id `00000000-0000-4000-8000-000000000001`, user `admin`, password `umami`.
- `eventCounts(session, since)`: GETs `/metrics?type=event` and yields a map of event name to count.
- `pageviewCount(session, since)`: GETs `/stats` and yields the `pageviews` number. It is the one signal that the browser tracker is alive, because the tracker sends it on load and the app emits only `products_searched` as a custom event, after consent.
- `pollUntil(read, satisfied, deadline?)`: recursively re-reads, with `cy.wait` between polls, until `satisfied` accepts the value or the deadline passes. It yields the last value.
- `waitForEvent(session, since, name, expected)`: `pollUntil` over `eventCounts`, waiting until `counts[name] >= expected`.
- `waitForPageviews(session, since, expected)`: `pollUntil` over `pageviewCount`.
- `withUmami(inspect)`: runs `inspect` with a fresh session only when the `liveProfile` env value is `true`. It does nothing on the demo profile, which has no Umami behind it.

## Relationships
The neighbors are the specs and script that consume these helpers (the helpers' own comments say they are shared by specs that ask "how many rows exist"):
- `src/modules/cart/tests/e2e/analytics.cy.ts`
- `tests/e2e/specs/journeys/ac12-my-privacy-choices-stick.cy.ts`
- `tests/e2e/specs/journeys/cu25-one-purchase-one-row-per-event.cy.ts`
- `tests/e2e/specs/journeys/vi4-a-guest-says-no-to-analytics.cy.ts`
- `scripts/lighthouse/evaluate.ts`

The file's contents don't show which exports each of these uses.

## Notes
- `endAt` is deliberately set 5 minutes into the future in both reads. The API container's clock may run ahead of the test machine's, and a window ending exactly now could drop its events.
- `pollUntil` settles on "at least" and never "exactly", since a count that has stopped rising can't be told apart from a second write that hasn't landed yet. Put exact-count assertions in the test, after polling.
- Assert on the poll's result with `.then`, not `.should`. The value no longer changes once polling stops, so `.should` would retry until the command timeout and report a misleading timeout.
- The responses are written against Umami 3.5 (`UMAMI_VERSION`). An unexpected response shape throws an error from `unknownShape` that names the expected version and asks whether the stack is on `latest`. Umami 3 returns `pageviews` as a bare number, where 2.x nested it as `{ value }`.
- The `cy.wait` in `pollUntil` carries an `eslint-disable` for `cypress/no-unnecessary-waiting`. The file justifies it as a bounded poll against a third system that neither repo drives.
