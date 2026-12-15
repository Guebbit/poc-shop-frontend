---
source: src/modules/returns/index.ts
source_sha256: f0987aea98b8180269c4098a7e929334c51f79563affd9731bfb4d99de32ceb5
context_sha256: 488d2ca8c36a3076faccba1aa90b6d0e49ddb2392801cbe27f67bfe79c10549e
generated_at: 2026-12-14T12:35:59.808080+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/index.ts

## Purpose
Public barrel of the `returns` module. It lists everything a sibling module may import from `returns`. Unused exports are allowed on purpose. An export nobody imports costs nothing, and a missing one pushes the next author to copy the logic.

## Key elements
- `export * from './domain/enums'`: re-exports all domain enums.
- `export * from './store'`: re-exports everything from the module store.
- `export * from './domain/whole-return'`: re-exports the whole-return domain code.
- Named re-exports of the default export of each Vue component:
  - `CancelRemainderDialog`
  - `RecordWithdrawalDialog`
  - `ReturnRequestForm`
  - `ReturnStaffActions`
  - `StatedAtFields`
  - `WithdrawalPanel`

## Relationships
- Re-exports `src/modules/returns/domain/enums.ts`, `src/modules/returns/domain/whole-return.ts` and `src/modules/returns/store.ts` wholesale with `export *`.
- Re-exports the default export of each of the six components in `src/modules/returns/components/` (`CancelRemainderDialog.vue`, `RecordWithdrawalDialog.vue`, `ReturnRequestForm.vue`, `ReturnStaffActions.vue`, `StatedAtFields.vue`, `WithdrawalPanel.vue`), under the component's own name.
- Defines no logic of its own. Consumers import from `src/modules/returns` and not from the internal files.

## Notes
- These are deliberately **not** published: views, routes, the manifest, `response-schemas.ts` and locales.
- `schemas.ts` is also left out, unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- The rule behind the barrel is in `docs/understand/strategic-ddd.md` §5.
- Because of the `export *` lines, anything newly exported from `enums`, `store` or `whole-return` becomes public automatically.
