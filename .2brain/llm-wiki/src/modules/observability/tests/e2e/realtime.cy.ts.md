---
source: src/modules/observability/tests/e2e/realtime.cy.ts
source_sha256: 273f564f7e7c840c0cd6da379426a5bc802d6c2e775d38473138b50b4453bb31
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T11:47:45.677141+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/e2e/realtime.cy.ts

## Purpose
Cypress end-to-end spec for the live observability stream. It exercises a real `EventSource` that authenticates with the operator's session cookie. Incoming frames are validated against the AsyncAPI contract (the e2e build sets `VITE_VALIDATE_RESPONSES` on) and rendered by the playground page. It checks that the stream shows what the server actually sent, not stale or replayed data.

## Key elements
- `describe('Realtime observability stream')` is the only suite. Its `beforeEach` visits `/en` and calls `cy.restore()` to reset state.
- The single test, "renders the connect snapshot, then an update counting traffic sent since", does the following:
  1. Calls `cy.loginAs('admin')`, then visits `/en/playground/realtime`.
  2. Clicks `[data-test=realtime-connect]`. It expects `realtime-status` to contain `open` and `realtime-feed-summary` to contain `snapshot`.
  3. Reads the requests stat (`[data-test=realtime-requests] .font-semibold`) as the baseline `before`.
  4. Sends `TRAFFIC = 5` `cy.request` calls to `${apiUrl}/locales`. These are public reads that need no session. `apiUrl` comes from `cy.env(['apiUrl'])`.
  5. Retries, with a 20s timeout, until the stat is at least `before + TRAFFIC`, then asserts the feed summary no longer contains `snapshot`.

## Relationships
No dependency-graph neighbors. The spec drives the app only through the browser and HTTP. It relies on the playground realtime page's `data-test` attributes and the `apiUrl` Cypress env value. None of these are defined in this file.

## Notes
- The test asserts only server-initiated events: the snapshot sent when the stream opens, and a periodic `metrics.updated` update. The comments say the server pushes the update every 5s, and the 20s timeout allows a few ticks under load.
- The update must reflect traffic sent after connecting, so a stuck or replayed payload cannot pass.
- The value selector uses `.font-semibold`, the stat card's only semibold line. A comment says this is deliberate because the size class is a Tailwind spelling that changes.
- The `/locales` requests are chosen because the backend's own counter must see them.
- `cy.loginAs` and `cy.restore` are custom Cypress commands used here but not defined in this file.
