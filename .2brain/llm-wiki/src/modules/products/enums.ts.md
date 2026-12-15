---
source: src/modules/products/enums.ts
source_sha256: fdfb3b88f0afd056177f43840bfcf52d7f158de7532f32365a30a03abd5742a0
context_sha256: ba37c24ff6b92f615762c5b93f76b03ab0ddca9ed2f3ace7db469d09fb1b9c52
generated_at: 2026-12-14T12:20:29.059233+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/enums.ts

## Purpose
Re-exports the runtime enum constants that the products module's templates need, taken from the generated API (`@api`). A `.vue` file may not import `@api` directly, so the enums are surfaced through this file and the module barrel instead.

## Key elements
- `DeletedFilter`: enum re-exported from `@api`.
- `ProductSortItem`: enum re-exported from `@api`. It holds the server-side sort tokens, which define the columns the products table may sort by.

## Relationships
- `src/modules/products/index.ts`: the barrel publishes these enums, so sibling modules read them from `@/modules/products`.
- `src/modules/products/views/ProductsList.vue`: a neighbor in the dependency graph. It is one of the templates that branch on these enums.

## Notes
- The file only re-exports. It defines no logic of its own.
- Both enums are runtime values, not just types, which is why templates can branch on them.
