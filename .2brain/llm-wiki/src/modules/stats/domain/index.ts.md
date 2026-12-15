---
source: src/modules/stats/domain/index.ts
source_sha256: aded725bbceba44e41e783d0fae7ab3943465aa6361fa5950df11ac0bbdcad50
context_sha256: bf65c084bbfc7e1a084cf30290520a107cad4a753960a6e777df27c26402266c
generated_at: 2026-12-14T12:51:17.775044+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/domain/index.ts

## Purpose
Barrel file for the stats domain. It re-exports the domain modules so consumers can import from one path. Its module doc describes the domain as "pure rules over periods, figures, charts and CSV."

## Key elements
- `export * from './calendar.ts'`
- `export * from './chart.ts'`
- `export * from './csv.ts'`
- `export * from './figures.ts'`
- `export * from './mermaid.ts'`
- `export * from './period.ts'`

The file defines no logic of its own. Everything it exposes comes from those six modules.

## Relationships
- **Re-exports from:** `src/modules/stats/domain/calendar.ts`, `chart.ts`, `csv.ts`, `figures.ts`, `mermaid.ts` and `period.ts` in the same directory.
- **Neighbors that likely consume it:** the stats components (`ChartWithTable.vue`, `OperationsSection.vue`, `ProductsSection.vue`, `SalesSection.vue`, `StatsPeriodForm.vue`), `src/modules/stats/store.ts` and `src/modules/stats/index.ts`. The graph links them to this file, but the barrel's content doesn't show which names each one imports.
- **Tests:** `src/modules/stats/tests/domain.spec.ts` and `src/modules/stats/tests/chart-with-table.spec.ts` are linked to it.

## Notes
- Because it uses `export *`, name collisions between the six modules would be ambiguous. Keep exported names unique across them.
- Imports use explicit `.ts` extensions.
