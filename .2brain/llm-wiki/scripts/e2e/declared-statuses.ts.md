---
source: scripts/e2e/declared-statuses.ts
generated_at: 2026-12-14T09:35:25.913208+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/declared-statuses.ts

## Purpose
Determines which HTTP statuses the OpenAPI contract declares for a single operation. It guards stubbed failure rows in e2e tests. A stub that answers a status the contract never lists for that operation tests a branch the server cannot produce, which is spec drift. The function is pure over the YAML text, so unit tests can cover it without a browser.

## Key elements
- `declaredStatuses(openApiYaml, method, pathTemplate): number[]` is the only export.
  - It parses the YAML with `yaml`'s `parse`.
  - It looks up `paths[pathTemplate][method.toLowerCase()].responses`.
  - It keeps only keys that are exactly three digits (`/^\d{3}$/`), converts them to numbers, and returns them in ascending order.
  - It returns `[]` when the path, method, or `responses` is missing.
- `OpenApiPaths` is an internal interface describing the slice of an OpenAPI document that is read (`paths` → method → `responses`).

## Relationships
- `cypress.config.ts`: a Cypress task there calls `declaredStatuses` with the text of the synced root `openapi.yaml` to check stubbed statuses.
- `tests/unit/scripts/e2e/declared-statuses.spec.ts`: the unit suite that pins this function's behavior.
- `tests/cross-cutting/module-map.spec.ts`: a cross-cutting spec that is a graph neighbor. The file content shows no direct interaction.

## Notes
- `default` and range keys such as `4XX` are skipped, because a stub cannot name them as a status.
- `method` is case-insensitive, but `pathTemplate` must match the contract's spelling exactly, for example `/orders/{id}/cancel`.
- The function does no validation of the document. It casts the parse result to `OpenApiPaths`.
- It uses `Array.prototype.toSorted`, which needs a runtime that supports it.
