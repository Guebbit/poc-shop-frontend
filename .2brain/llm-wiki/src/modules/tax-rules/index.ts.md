---
source: src/modules/tax-rules/index.ts
source_sha256: 9c0c763889f0272c1e43ddf1fd728c985fdfcf6b4ebfa7eae068091c195a8a46
context_sha256: 6b49e5beb17b175e0ea172d93f945868024d5e1a62e5e2cb5eca46f60ed370e9
generated_at: 2026-12-19T11:50:26.532853+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/index.ts

## Purpose
Public barrel for the tax-rules module. It defines what sibling modules may import from tax-rules by re-exporting the module's public surface from one entry point.

## Key elements
- `export * from './enums'`: re-exports everything from the module's enums.
- `export * from './store'`: re-exports everything from the module's store.

## Relationships
- `./enums` (`src/modules/tax-rules/enums.ts`): fully re-exported.
- `./store` (`src/modules/tax-rules/store.ts`): fully re-exported.

## Notes
- Exports that nothing imports yet are allowed on purpose. A missing export makes the next author copy the logic.
- The following are never published through this barrel:
  - views
  - routes
  - the manifest
  - `response-schemas.ts`
  - locales
  - `schemas.ts`, unless a sibling imports it
- `schemas.ts` is kept out because it pulls the generated Zod contract into the entry chunk. `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets that chunk.
- The rule behind this is documented in `docs/understand/strategic-ddd.md` §5.
- Because the barrel uses `export *`, anything newly exported from `enums.ts` or `store.ts` becomes public automatically.
