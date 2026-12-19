---
source: scripts/e2e/webhook-demo-secret.ts
source_sha256: 5fe2e04bbca83084edb09f7338947c3d6dc97a491b724f64f05c6194eb9832f4
context_sha256: fb35a6c39963b41be82c8be0fc661c0279271ba1d01bc41187b28c20ee8d78db
generated_at: 2026-12-19T10:52:37.387009+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/webhook-demo-secret.ts

## Purpose
Exports the signing secret of the seeded demo webhook subscription. The value mirrors the paired backend's `WEBHOOK_DEMO_SECRET` (in `<paired-backend>/scenarios/webhooks.ts`), which is a fixed, public demo value. The file is kept separate so browser-run journeys can import the secret without pulling in Node-only modules.

## Key elements
- `DEMO_WEBHOOK_SECRET`: a string constant in `whsec_<base64>` form. The base64 part decodes to `"demo-webhook-secret-do-not-use-in-production"`.

## Relationships
- `scripts/e2e/webhook-sink.ts`: the sink sits beside this file and imports `node:http` and `node:crypto`. That is why the secret lives in its own file, so a browser-side import doesn't drag in those Node modules.
- `tests/e2e/specs/journeys/in3-a-note-fires-a-signed-webhook.cy.ts` and `tests/e2e/specs/journeys/in3b-an-order-fires-a-webhook.cy.ts`: these journeys are the consumers. They run in the browser and import the secret from here.

## Notes
- The constant must stay in sync with the backend's `WEBHOOK_DEMO_SECRET`. Nothing in this file enforces that.
- Don't add Node-only imports to this file, or browser journeys that import it will break.
- The secret is a public demo value and is not for production use.
