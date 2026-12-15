---
source: src/modules/notifications/index.ts
source_sha256: 252b78d149fc56bf8848e11a53ab1b2dbf16236e20416df68a6310f8c8ffe465
context_sha256: b02fd6ee83149e75c796ec584f9bfbf9cbc9395ae1d8befadaeb79caff2c73a5
generated_at: 2026-12-14T11:40:34.212201+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/index.ts

## Purpose
Public barrel for the notifications module. It re-exports everything a sibling module is allowed to import, so consumers use one entry point instead of reaching into internal files.

## Key elements
- `export * from './notice-registry'`, `'./notices'`, `'./store'`, `'./types'`: re-export the module's notice registry, notices, store and types.
- `export * from './composables/use-inbox-lifecycle'` and `'./composables/use-notification-link'`: re-export the two composables.
- `NotificationsBell`: the default export of `src/modules/notifications/components/NotificationsBell.vue`, re-exported under a name.

## Relationships
- Contains no logic of its own. It only re-exports from `notice-registry.ts`, `notices.ts`, `store.ts`, `types.ts`, `use-inbox-lifecycle.ts`, `use-notification-link.ts` and `NotificationsBell.vue`.

## Notes
- Unused exports are allowed on purpose. An export nobody imports yet costs nothing, and a missing one makes the next author copy the logic.
- Deliberately not exported: views, routes, the manifest, `response-schemas.ts` and locales.
- `schemas.ts` is not exported unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, and `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets that chunk.
- The rule behind the barrel is in `docs/understand/strategic-ddd.md` §5.
