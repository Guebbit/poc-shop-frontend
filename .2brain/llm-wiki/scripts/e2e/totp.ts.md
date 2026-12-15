---
source: scripts/e2e/totp.ts
source_sha256: 5338e5aba8f77eb18a0be00319c0a1cec3b829d9c601c6f7e9615068e0305306
context_sha256: 2ae12c1493f5406047872cd97d8572dad5dd578c917d5b3aac7ab027e09a0778
generated_at: 2026-12-14T09:38:57.546202+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/totp.ts

## Purpose
Produces the six-digit TOTP code an authenticator app would show for a secret, so end-to-end journeys can enrol a TOTP secret and later sign in with it. It has no Cypress dependency and sits outside `tests/support/e2e/` so unit tests can cover it without a browser. It runs in Cypress' Node process (via `cy.task('totpCode')`) rather than in the browser bundle, and uses the same `otplib` major version as the verifying backend.

## Key elements
- `TotpRequest` — `{ secret, stepsFromNow }`: a base32 secret plus how many 30-second steps ahead to mint for.
- `totpCode(request, now?)` — generates a code at `now + stepsFromNow * 30s` (clock injectable). Use 0 to confirm a fresh enrolment and at least 1 afterwards, so the next step's code verifies immediately instead of after a real wait.
- `loginTotpCode(secret, now?, sleep?)` — mints a staff-login code for the earliest acceptable step that has not been used yet. It reads the clock 1500 ms behind, tries the current and next step, and records the step per secret. If both are spent, it sleeps until the next step opens and retries. Clock and sleep are injectable.
- `forgetLoginCodes(seededAt?)` — clears the per-secret used-step memory and returns `null`, which is what a Cypress task needs. With `seededAt` (a live reseed finished), it also sets a global "seeded through" step that no secret will mint at or before. Without it (demo restore), it resets that mark to `-Infinity`.
- `loginTotpCodeFor(secret, apiUrl)` — like `loginTotpCode`, but first fetches `${apiUrl}/__test/clock` to learn the backend's clock and applies the skew. If the route is missing, fails, or returns an unparseable value, the skew falls back to 0.
- Module state: `lastLoginStep` (a Map of the newest step used per secret) and `seededThrough`.

## Relationships
- `tests/unit/scripts/e2e/totp.spec.ts` — unit tests for this module; the injectable `now` and `sleep` parameters exist for them.
- `cypress.config.ts` — the Cypress Node process that runs this code; the file header says it is invoked through the `totpCode` Cypress task.
- `tests/support/e2e/admin-api-task.ts` — a neighbor in the dependency graph, listed among the related support code.
- `scripts/e2e/device-session.ts`, `scripts/lighthouse/collect.ts`, `tests/unit/scripts/e2e/cypress-spec-globs.spec.ts` — related through the dependency graph. The file itself shows no direct interaction with them.

## Notes
- The backend rejects a step used twice (replay protection) and accepts the current and next step, though not the previous one. That gives roughly two logins per secret per 30 seconds, and extra logins block until the clock advances.
- Call `forgetLoginCodes` whenever the backend's data is restored or reseeded. A demo restore also resets the backend's replay mark, so stale memory would only cause pointless waits. A live reseed keeps the mark, and its own staff logins have already spent the current step, which is why `seededAt` matters.
- The module-level state persists for the lifetime of the Node process, so it is shared across specs in a run.
- `loginTotpCodeFor` exists because the demo backend's clock can be moved (`cy.travel`), and a code minted from the local clock after a jump would be refused.
