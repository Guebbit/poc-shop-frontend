---
source: scripts/e2e/live-rate-limit-guard.ts
source_sha256: 1f025a1516e54c53fe77570c628017d3780f425c931803374dd05a04d9a34c0f
context_sha256: da0b6c376d9a8c20aa2b1e80516ed17f1ecbf634a9cce92131d6f34d9fae387b
generated_at: 2026-12-14T09:36:17.356456+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/live-rate-limit-guard.ts

## Purpose
A pre-flight guard for live-profile end-to-end runs. The backend keeps rate-limit counters in Redis only when `NODE_RATE_LIMIT_REDIS_URL` is set; otherwise they live in the server process, where the between-spec reseed (`LIVE_RESET_COMMAND`, run through `cy.exec`) cannot clear them. `cy.exec` swallows the reseed's warning, so the run would otherwise fail late (the seeded customer's sixth card payment gets a 429 and the journey times out waiting for `payment-status`). This guard fails fast with a single clear error instead.

## Key elements
- `assertLiveRateLimitStore(liveProfile: boolean, redisUrl?: string): void` is the only export.
  - Returns immediately when `liveProfile` is false (the demo profile never throws).
  - Returns when `redisUrl` is defined and non-blank after `trim()`.
  - Otherwise throws an `Error` that names `NODE_RATE_LIMIT_REDIS_URL`, explains the consequence, and points to the live E2E recipe doc (step 3) so the value can be exported to match the backend.

## Relationships
- `cypress.config.ts` is a neighbor in the dependency graph. The parameter docs describe `liveProfile` as `CYPRESS_liveProfile=true` and `redisUrl` as this process's `NODE_RATE_LIMIT_REDIS_URL`, so it is presumably called from the Cypress config at startup.
- `tests/unit/scripts/e2e/live-rate-limit-guard.spec.ts` is the unit spec for this function.

## Notes
- The check reads the Redis URL from the shell that launches Cypress, not from the backend. The error message says to export the same value the backend uses.
- Only presence is checked. A whitespace-only value counts as unset, and the URL is not validated or connected to.
