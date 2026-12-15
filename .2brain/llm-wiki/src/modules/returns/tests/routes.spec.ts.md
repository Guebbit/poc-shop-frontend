---
source: src/modules/returns/tests/routes.spec.ts
source_sha256: a305b970062d29f4a29afd95e6a27bb830c8e011ed60efda249710fca0796b4a
context_sha256: 0578124c795920b80b90a9a1c694e62975fd4e2900728ee378ac333115e71dd3
generated_at: 2026-12-14T12:39:09.440799+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/routes.spec.ts

## Purpose
A Vitest spec that pins the `meta.access` (and `meta.can`) declared by each route in the returns module against a hard-coded table. It exists because a route that quietly loses its `meta.access` still renders and is simply open to everyone. Both access levels here need a session and nothing more: a customer reads their own returns, and which moves staff may make is `Return.actions`, never a route rule.

## Key elements
- **`returns route access` suite**, with three kinds of checks:
  - **`ReturnsList` and `ReturnTarget`** (via `it.each`): each route must exist, have `meta.access === 'auth'`, and have no `can` property in `meta`.
  - **`SalesReturns`**: `meta.access` must be `'auth'` and `meta.can` must equal `['read', 'Return']`. That is the key that reads every return.
  - **Completeness check**: the sorted list of route names must equal exactly `ReturnTarget`, `ReturnsList` and `SalesReturns`. Adding or removing a route fails the test until this table is updated.

## Relationships
- Imports the default export of `../routes` (`src/modules/returns/routes.ts`), an array of route records. It looks routes up by `name` and reads their `meta`.

## Notes
- Routes are looked up by `name`, so renaming a route fails the test.
- The `not.toHaveProperty('can')` assertion deliberately stops permission rules from being added to the two session-only routes.
- A new route must be added to both the per-route expectations and the name list in the last test.
