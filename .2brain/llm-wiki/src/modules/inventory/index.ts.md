---
source: src/modules/inventory/index.ts
source_sha256: 21d8b3866f89a3962c2ce7af2358c3edf10e76daaae961a199516298236a87ad
context_sha256: b24a531e5830bc0ed73d7bb337ad333367c2358cdb74422ee7eea2ef1f6e64f4
generated_at: 2026-12-19T11:25:32.663655+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/index.ts

## Purpose
Public barrel for the inventory module. It lists everything sibling modules may import from inventory, so other modules use this entry point and don't reach into internals or copy logic.

## Key elements
- `export * from './enums'`: inventory enums.
- `export * from './store'`: the module's store.
- `export * from './composables/use-product-picker'`, `use-stock-count` and `use-watch-availability`: the three composables.
- `export * from './domain'`: the domain layer's public surface.
- Named component re-exports, each the default export of its `.vue` file:
  - `AvailabilityWatcher`
  - `BackorderLimitDialog`
  - `MovementLedger`
  - `OpeningStockField`
  - `PreorderProductsTable`
  - `StockBoard`
  - `StockMovementForm`

## Relationships
- It only re-exports. It has no logic of its own, and it depends on every neighbor listed above.
- Consumers outside the module are expected to import through this file.

## Notes
- Unused exports are allowed on purpose. An export nobody imports yet costs nothing, and a missing one makes the next author copy the logic.
- These are deliberately not published:
  - views, routes, the manifest, `response-schemas.ts` and locales
  - `schemas.ts`, unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- The governing rule is documented in `docs/understand/strategic-ddd.md` §5.
- The `export *` lines forward every export of their source modules, so anything added to those modules becomes public automatically.
