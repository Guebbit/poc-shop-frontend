---
source: src/modules/payments/tests/e2e/tasks.ts
source_sha256: 052939cd95326b9143b03e38acb05e40444d3008da12c917d5e4db6f8ca3414d
context_sha256: 917dcc1accdbd6508505ef4ba5c0e29d85cf09074a2613022b2a02a5c0fa727d
generated_at: 2026-12-14T12:14:18.772876+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/e2e/tasks.ts

## Purpose
Declares the payments module's Cypress tasks. It re-exports the Node-side webhook helper as a task map, so the e2e runner can register it. Per the file's doc comment, `scripts/e2e/module-tasks.ts` finds this file.

## Key elements
- `e2eTasks`: exported object `{ postPaymentWebhook }`. It is the set of tasks this module adds to the run.
- `postPaymentWebhook`: imported from `../node/payment-webhook`. The file's doc comment describes the task as signing and posting a provider webhook.

## Relationships
- Imports `postPaymentWebhook` from `src/modules/payments/tests/node/payment-webhook.ts`, which holds the implementation. This file only exposes it.

## Notes
- This file has no logic of its own. To add a payments task, implement it under `tests/node/` and add it to the `e2eTasks` object.
