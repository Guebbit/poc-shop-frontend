---
source: scripts/e2e/declared-statuses.ts
generated_at: 2026-12-19T10:50:37.235515+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/declared-statuses.ts

## Purpose
Answers which HTTP statuses the OpenAPI contract declares for a single operation. It guards stubbed failure rows in e2e tests. A stub that returns a status the contract never lists for that operation tests a branch the server cannot produce, which is spec drift. The function is pure over the YAML text, so the unit suite can pin it without a browser.

## Key elements
- `declaredStatuses(openApiYaml, method, pathTemplate): number[]` is the only export.
  - It parses the YAML with `yaml`'s `parse`.
  - It looks up `paths[pathTemplate][method.toLowerCase()].responses`.
  - It keeps only keys that are exactly three digits (`/^\d{3}$/`), converts them to numbers and returns them in ascending order.
  - `default` and range keys such as `4XX` are skipped.
  - It returns an empty array if the path, the method or `responses` is missing.
- `OpenApiPaths` is a private interface describing the slice of an OpenAPI document the module reads.

## Relationships
- `cypress.config.ts`: a Cypress task there calls `declaredStatuses`. The file's header says the task reads the synced root `openapi.yaml`.
- `tests/unit/scripts/e2e/declared-statuses.spec.ts`: the unit spec that covers this function.
- `tests/cross-cutting/module-map.spec.ts`: listed as a graph neighbor. The file shows no direct interaction with it.

## Notes
- `method` is case-insensitive, but `pathTemplate` must match the contract's spelling exactly, for example `/orders/{id}/cancel`. There is no normalization.
- An unknown operation gives `[]` rather than an error, so callers can't tell "not in the contract" from "declares no numeric statuses".
- `toSorted` requires a recent runtime (Node 20 or later).
