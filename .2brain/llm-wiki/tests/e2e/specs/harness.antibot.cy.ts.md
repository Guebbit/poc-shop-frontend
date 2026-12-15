---
source: tests/e2e/specs/harness.antibot.cy.ts
source_sha256: 2a4493576e543ab85958d65ab4b4f774171e680a6f6937ae6b421fc4b204a0d7
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:42:51.534818+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/harness.antibot.cy.ts

## Purpose
A Cypress end-to-end spec that verifies the antibot run boots a backend with the human-challenge provider enabled. Every `*.antibot.cy.ts` spec depends on that provider. The functional run never executes this spec (`ANTIBOT_SPEC_GLOBS`). The spec guards against a mis-wired shard/matrix entry. Without it, such a run would pass every antibot journey's "provider is off" branch silently.

## Key elements
- `describe('The antibot run')`: the only suite. Its `beforeEach` visits `/en`.
- Test `boots a backend whose human-challenge provider is altcha, and serves its challenge`:
  - Reads `apiUrl` through `cy.env(['apiUrl'])`.
  - Requests `${apiUrl}/config` and asserts `body.antibot.provider` equals `'altcha'`.
  - Requests `${apiUrl}/antibot/challenge` and asserts the status is `200`.
- The `// requires-module: none` header comment marks the spec as needing no module.

## Relationships
No graph neighbors. The file imports nothing. It talks only to the running backend over HTTP (`/config`, `/antibot/challenge`), at an `apiUrl` supplied by the Cypress environment. Its header comment mentions `ANTIBOT_SPEC_GLOBS` and the other antibot specs, but only as documentation.

## Notes
- It is a harness sanity check, not a user journey. It is meant to fail loudly if the antibot run is configured without the provider.
- `apiUrl` is wrapped in `String(...)` before being used in URLs.
