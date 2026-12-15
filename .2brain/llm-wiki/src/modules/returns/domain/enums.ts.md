---
source: src/modules/returns/domain/enums.ts
source_sha256: d4a223e9aea3bf9c7e7beb0ea0e3606b30b03a3cf297d058597b64d534040417
context_sha256: 51426169a73e70c2da04d18d2dd3fde501c6fe4d5bb672f61f37d3cbafa5fb57
generated_at: 2026-12-14T12:35:32.957547+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/domain/enums.ts

## Purpose
Re-exports the runtime enum constants that the Returns module's templates branch on, taken from the generated API (`@api`). A `.vue` file may not import `@api` directly, so this file acts as the module's entry point for those values. Siblings read them through the module barrel (`@/modules/returns`).

## Key elements
- `ReturnStatus`: return lifecycle states.
- `ReturnReason`: reasons for a return.
- `ReturnDeclineReason`: decline codes.
- `StaffStatementChannel`: the channels through which staff record a statement.

All four are plain re-exports from `@api`. The file defines no logic of its own.

## Relationships
- `src/modules/returns/index.ts`: the barrel publishes these enums, so other code imports them from `@/modules/returns`.
- `src/modules/returns/views/ReturnsList.vue`, `src/modules/returns/schemas.ts` and `src/modules/returns/domain/statement.ts` are graph neighbors. The file content doesn't show how each one uses these enums.

## Notes
- Keep the re-exports as named exports from `@api`, one at a time. The header says this is how the enums reach `.vue` files, which can't import `@api` themselves.
- Outside this module, import from `@/modules/returns` rather than from this file.
