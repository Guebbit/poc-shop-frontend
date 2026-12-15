---
source: src/modules/observability/index.ts
source_sha256: e8acef799f4a1b9fcc7b6abf8e788e280648adc2d261ce520c9e1658c44ef4de
context_sha256: 9d0b6f3ecf63dbbbab9a6355fe96a31d975db28b19195a93a5b3f6641c0a6550
generated_at: 2026-12-14T11:45:14.727583+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/index.ts

## Purpose
Public barrel for the observability module. It re-exports everything a sibling module is allowed to import, so other modules depend on this single entry point and not on internal paths. Unused exports are allowed on purpose. The file's header says an unused export costs nothing, while a missing one makes the next author copy the logic.

## Key elements
- `export * from './enums'`, `'./audit-target'`, `'./store'`, `'./types'`: re-export the module's enums, audit-target helpers, store, and types.
- `export * from './use-realtime-observability'`: re-exports the realtime observability composable.
- `export * from './composables/use-admin-observability'` and `'./composables/use-audit-trail'`: re-export the admin observability and audit-trail composables.
- `AdminAuditTab`, `AdminOverviewTab`, `AuditMetadataDetail`: the default exports of the matching `.vue` components, re-exported under named bindings.

## Relationships
Every neighbor listed is re-exported from this file, and the file contains no logic of its own:
- `src/modules/observability/enums.ts`, `src/modules/observability/audit-target.ts`, `src/modules/observability/store.ts`, `src/modules/observability/types.ts` and `src/modules/observability/use-realtime-observability.ts` are exported wholesale.
- `src/modules/observability/composables/use-admin-observability.ts` and `src/modules/observability/composables/use-audit-trail.ts` are exported wholesale.
- `src/modules/observability/components/AdminAuditTab.vue`, `src/modules/observability/components/AdminOverviewTab.vue` and `src/modules/observability/components/AuditMetadataDetail.vue` are exposed as named component exports.

## Notes
- Deliberately not published: views, routes, the manifest, `response-schemas.ts` and locales.
- `schemas.ts` is also left out unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- Because the exports use `export *`, any new public symbol in the re-exported files becomes part of the module's public surface automatically.
- The governing rule is documented in `docs/understand/strategic-ddd.md` §5.
