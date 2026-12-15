---
source: scripts/e2e/webhook-demo-secret.ts
generated_at: 2026-12-14T09:39:24.431375+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/webhook-demo-secret.ts

## Purpose
Exports the signing secret of the seeded demo webhook subscription. The value mirrors the paired backend's `WEBHOOK_DEMO_SECRET` (in that backend's `scenarios/webhooks.ts`), a fixed, public demo value. The file is deliberately standalone so browser-run journeys can import the secret without pulling in Node-only modules.

## Key elements
- `DEMO_WEBHOOK_SECRET` — a string constant in `whsec_<base64>` form. The base64 part decodes to `"demo-webhook-secret-do-not-use-in-production"`.

## Relationships
- `scripts/e2e/webhook-sink.ts` — sits beside this file and imports `node:http` and `node:crypto`. That is why the secret lives in its own file: a browser-side journey cannot import the sink.
- `tests/e2e/specs/journeys/in3-a-note-fires-a-signed-webhook.cy.ts` and `tests/e2e/specs/journeys/in3b-an-order-fires-a-webhook.cy.ts` — the journey specs in the dependency graph. The file's comment says a journey imports this secret and runs in the browser.

## Notes
- Keep this file free of Node-only imports, or it will break browser-run journeys.
- The value must stay in sync with the backend's `WEBHOOK_DEMO_SECRET`. It is a public demo value, not a real secret.
