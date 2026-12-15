---
source: src/modules/api-keys/index.ts
source_sha256: f0f7c133183686d4ae6337f7b35b0907043a10fd3f48dcd0d9385b0b47df7f89
context_sha256: 6f31f3707d3861627d53c348ce3964da719e7209a357c58be6c308e9be644160
generated_at: 2026-12-14T10:43:32.040371+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/index.ts

## Purpose
Public barrel for the `api-keys` module. It defines what sibling modules may import from api-keys by re-exporting selected files. Its doc comment sets the rule that only things a sibling needs are published here.

## Key elements
- `export * from './enums'` re-exports everything from `enums.ts`.
- `export * from './store'` re-exports everything from `store.ts`.

The file has no logic of its own.

## Relationships
- `src/modules/api-keys/enums.ts`: fully re-exported.
- `src/modules/api-keys/store.ts`: fully re-exported.

## Notes
- Unused exports are allowed on purpose. An export nobody imports yet costs nothing, and a missing one makes the next author copy the logic.
- Never published through this barrel:
  - views, routes, the manifest, `response-schemas.ts` and locales;
  - `schemas.ts`, unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- The governing rule is documented in `docs/understand/strategic-ddd.md` §5.
