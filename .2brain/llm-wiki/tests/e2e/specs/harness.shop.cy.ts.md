---
source: tests/e2e/specs/harness.shop.cy.ts
source_sha256: 85a1f4bf78399deaa32899d30a3dff226c2e8f65d81d28161f3fad2e3ea00870
context_sha256: 109d441e2a265330c93ff442ed3a68db011bb73dfadce18e94cf676968f2544a
generated_at: 2026-12-14T13:43:19.938172+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/harness.shop.cy.ts

## Purpose
A Cypress e2e spec covering the journey-harness levers that exist only in a shop build: the signed payment webhook, and the browser HTTP cache that `cy.restore` empties. It is separate from `harness.cy.ts` so a core build, which has no payments or products modules, can still run the rest of the harness. The `// requires-module: payments, products` header declares this dependency.

## Key elements
- **`describe('The journey harness, shop levers')`**: top-level suite. Its `beforeEach` visits `/en` and calls `cy.restore()`.
- **Webhook test**: uses `postPaymentWebhook` to check that a signed event (`evt-harness-ignored`) returns `204`. It then posts an event (`evt-harness-stale`) with a signature timestamp one hour old and expects `400`.
- **Cache test**: checks that `cy.restore()` empties the HTTP cache. It runs only against a live backend (`cy.skipUnlessLive()`).
  1. It creates a product in a uniquely named category (`harnesscat<timestamp>`) via `cy.apiAs('admin', 'POST', '/products', ...)`.
  2. It reads `GET /products/facets` through the page's own `win.fetch`, so the browser cache is involved, and asserts the category appears.
  3. It calls `cy.restore()` and asserts the category is gone on the next read.
- **`FacetsBody`**: interface for the one slice of the facets response the test reads (`categories: { name }[]`).
- **`HOUR_MS`**: constant `3_600_000`, used to compute the stale timestamp.

## Relationships
- Imports `postPaymentWebhook` from `src/modules/payments/tests/e2e/harness.ts`. That is the only helper the webhook test uses to send signed (or deliberately stale-signed) payment webhooks. The second argument is a timestamp in seconds.

## Notes
- The cache test is skipped when not live. The code comment says only a real response cache answers `Cache-Control: max-age`, and the demo's cache is off.
- The facets read goes through `win.fetch` rather than a Cypress request, because only the browser's fetch exercises the browser cache.
- The webhook stale-signature check passes `Date.now()` in seconds minus one hour, not milliseconds.
- The spec relies on custom Cypress commands defined elsewhere in the harness: `cy.restore`, `cy.skipUnlessLive`, `cy.apiAs`, `cy.step`, and `cy.env`.
