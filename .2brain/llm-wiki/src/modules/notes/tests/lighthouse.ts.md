---
source: src/modules/notes/tests/lighthouse.ts
source_sha256: 247365490672032416ea51e426276d5fd2a300bff47f45104d0104855744fd53
context_sha256: 7acb346f551453fdaf19874c58a3af0448cc79e306b90ebd9f959488e31c1cf3
generated_at: 2026-12-14T11:35:13.185282+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/lighthouse.ts

## Purpose
Declares the Lighthouse case contributed by the notes module: the single public page, a published note viewed by a guest. Each module keeps its own cases alongside its tests (see `docs/understand/tours.md`).

## Key elements
- `lighthouseCases` — exported read-only array of `LighthouseCase` entries. It currently holds one case:
  - `name`: `note/published`
  - `route`: `/en/notes/published/65e1a0000000000000000e04`

## Relationships
- Imports the `LighthouseCase` type (type-only) from `tests/support/lighthouse/case.ts`, which defines the shape each entry must follow.

## Notes
- The note ID in the route is the admin's seeded published note. A comment calls it the backend demo scenario's pinned ID, so the route depends on that seed data staying unchanged.
- The route is hardcoded with the `/en` locale prefix.
