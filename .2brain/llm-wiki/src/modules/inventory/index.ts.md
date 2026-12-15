---
source: src/modules/inventory/index.ts
generated_at: 2026-12-14T11:16:49.646331+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/index.ts

## Purpose
Public barrel for the inventory module. It lists everything sibling modules may import from inventory: enums, the store, composables, domain exports, and selected Vue components. Sibling modules should import from here rather than reaching into internal files.

## Key elements
- `export * from './enums'`: inventory enums.
- `export * from './store'`: the module's store.
- `export * from './composables/use-product-picker'`, `use-stock-count` and `use-watch-availability`: the three composables.
- `export * from './domain'`: the domain layer's public exports.
- Named re-exports of each component's default export:
  - `AvailabilityWatcher`
  - `BackorderLimitDialog`
  - `MovementLedger`
  - `OpeningStockField`
  - `PreorderProductsTable`
  - `StockBoard`
  - `StockMovementForm`

## Relationships
- Re-exports every graph neighbor: the seven `.vue` components, the three composables, `domain/index.ts`, `enums.ts` and `store.ts`.
- Contains no logic of its own. Consumers get these symbols through this file, and the neighbors do not depend on it.

## Notes
- Unused exports are allowed on purpose. The header comment says an export nobody imports yet costs nothing, while a missing one makes the next author copy the logic.
- Some files are deliberately never published: views, routes, the manifest, `response-schemas.ts` and locales.
- `schemas.ts` is published only if a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- The header cites `docs/understand/strategic-ddd.md` §5 for the rule.
- The `export *` lines forward all named exports from their modules, so a new export in those files becomes public automatically. Components need an explicit line added here.
