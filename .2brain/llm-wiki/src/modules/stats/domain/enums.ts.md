---
source: src/modules/stats/domain/enums.ts
source_sha256: c6f9fa61feb688e49deef33393a2febb735f5140bbfd99372eb5cd07140b085c
context_sha256: 24a803eb23c1e4e9d06c95b54fa4f8b0cf4ddbca4ab574a9948bc7c71db72247
generated_at: 2026-12-14T12:51:05.566278+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/domain/enums.ts

## Purpose
Re-exports runtime enum constants from the generated API (`@api`) so the Stats module's templates can branch on them. A `.vue` file may not import `@api` directly, so this file acts as the intermediary. It currently covers the bucket size that a period form offers.

## Key elements
- `StatsInterval`: an enum re-exported unchanged from `@api`. It represents the bucket size (interval) offered by the stats period form.

## Relationships
- `src/modules/stats/index.ts`: the module barrel publishes these enums, so sibling modules read them from `@/modules/stats`.
- `src/modules/stats/components/StatsPeriodForm.vue`: the form is the template that branches on the interval enum. It gets the enum through this file instead of importing `@api`.
- `src/modules/stats/domain/period.ts`: a domain neighbor in the dependency graph. The file's content shows no further interaction with it.

## Notes
- The file has no logic of its own. It is a single `export { ... } from '@api'`.
- To expose another generated enum to templates, re-export it here one name at a time. Don't add `@api` imports to `.vue` files.
