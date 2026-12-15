---
source: scripts/lighthouse/route.ts
source_sha256: dae3a31cb0ac9a7b32cd8c6b23c69566f85f0a91fdc44824bad17360a06865d2
context_sha256: 5fcbf1bd067daf98ba55bd819f1dd8e3ca0d26c6fe55c66fd81369e848706aa1
generated_at: 2026-12-14T09:44:25.792257+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/route.ts

## Purpose
Resolves a Lighthouse case's route by replacing `{subject:<name>}` placeholders with real row ids that the backend publishes via `/__test/scenario`. For example, `{subject:product.rich}` becomes that row's id. The module is pure: it does no I/O and only transforms strings.

## Key elements
- `PLACEHOLDER` (internal): the regex `/\{subject:([^}]+)\}/g`. It matches `{subject:<guarantee name>}` and captures the name.
- `resolveRoute(route, subjects)` (exported): replaces every placeholder in `route` with `subjects[name]`.
  - `subjects` is a read-only map from guarantee name to row id.
  - It throws an `Error` if a placeholder names a subject missing from `subjects`. The message includes the route, the missing name, and the published names (or `none`).

## Relationships
- `scripts/lighthouse/collect.ts`: a graph neighbor. This file's header says routes are resolved from the backend's `/__test/scenario` data, but the content does not show how `collect.ts` uses `resolveRoute`.
- `tests/unit/scripts/lighthouse/route.spec.ts`: the unit test for this module.

## Notes
- Because the function is pure, the caller must fetch the subjects map from the backend itself.
- A route with no placeholders is returned unchanged.
- A missing subject fails loudly instead of leaving the placeholder in the route.
