---
source: src/modules/stats/index.ts
source_sha256: 2e762f10909d06b2b801d25bcbf3f83f74586a294d8099a4ad97decdf307225f
context_sha256: 91fa7c8753450567b2075d377f1b51ce3a9cac57740fa528cb3fac2de7aac92e
generated_at: 2026-12-14T12:51:54.319813+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/index.ts

## Purpose
Public barrel for the Stats module. It lists everything a sibling module may import from Stats, so other modules depend on this entry point and not on Stats internals. Unused exports are allowed on purpose, because a missing export would push the next author to copy the logic.

## Key elements
- `export * from './domain/enums'`: re-exports the domain enums from `src/modules/stats/domain/enums.ts`.
- `export * from './domain'`: re-exports the domain layer from `src/modules/stats/domain/index.ts`.
- `export * from './store'`: re-exports the module's store from `src/modules/stats/store.ts`.
- `ChartWithTable`: default export of `src/modules/stats/components/ChartWithTable.vue`, re-exported by name.
- `MermaidChart`: re-exported from `src/modules/stats/components/MermaidChart.vue`.
- `OperationsSection`: re-exported from `src/modules/stats/components/OperationsSection.vue`.
- `ProductsSection`: re-exported from `src/modules/stats/components/ProductsSection.vue`.
- `SalesSection`: re-exported from `src/modules/stats/components/SalesSection.vue`.
- `StatsPeriodForm`: re-exported from `src/modules/stats/components/StatsPeriodForm.vue`.

## Relationships
- It only re-exports. It has no logic of its own.
- It pulls in `src/modules/stats/domain/enums.ts`, `src/modules/stats/domain/index.ts` and `src/modules/stats/store.ts` with `export *`.
- It re-exports the six Vue components listed above by name, taking each one's default export.

## Notes
- The following are deliberately **not** published: views, routes, the manifest, `response-schemas.ts` and locales.
- `schemas.ts` is also left out unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- The rule behind this barrel is documented in `docs/understand/strategic-ddd.md` §5.
- Adding a new export here is cheap. Adding one that drags heavy code, such as schemas, into the entry chunk can break the chunk budget test.
