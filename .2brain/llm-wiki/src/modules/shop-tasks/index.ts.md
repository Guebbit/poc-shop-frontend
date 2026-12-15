---
source: src/modules/shop-tasks/index.ts
source_sha256: ae874e5fa11b1d01206edbca12cc48ce4c45660e256bbb626f09fd52481b7025
context_sha256: ea426ea1fb6f7e780d8d7e7ebfe19d8fafc60a61ae451a64f7384bcefee50303
generated_at: 2026-12-14T12:41:09.004438+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/index.ts

## Purpose
Public barrel for the `shop-tasks` module. It lists everything a sibling module is allowed to import from `shop-tasks`. Other modules should import from here and not from the module's internal files.

## Key elements
- `export * from './describe'`: re-exports everything from `src/modules/shop-tasks/describe.ts`.
- `export * from './notices'`: re-exports everything from `src/modules/shop-tasks/notices.ts`.
- `export * from './store'`: re-exports everything from `src/modules/shop-tasks/store.ts`.
- `export * from './composables/use-shop-work-feed'`: re-exports the shop work feed composable from `src/modules/shop-tasks/composables/use-shop-work-feed.ts`.
- `ShopWorkFeed`: the default export of `src/modules/shop-tasks/components/ShopWorkFeed.vue`, re-exported under a named export.

## Relationships
- `src/modules/shop-tasks/describe.ts`, `src/modules/shop-tasks/notices.ts`, `src/modules/shop-tasks/store.ts` and `src/modules/shop-tasks/composables/use-shop-work-feed.ts` are wildcard re-exported. Their full public surface becomes the module's public surface.
- `src/modules/shop-tasks/components/ShopWorkFeed.vue` is re-exported as the named `ShopWorkFeed` component.
- The file has no logic of its own. It only re-exports from these five neighbors.

## Notes
- Unused exports are allowed on purpose. An export nobody imports yet costs nothing, and a missing one makes the next author copy the logic.
- Some things are deliberately not exported: views, routes, the manifest, `response-schemas.ts` and locales.
- `schemas.ts` is also left out unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- Because the first four re-exports are `export *`, anything newly exported from those files is automatically public. Name collisions between them would also surface here.
- The governing rule is in `docs/understand/strategic-ddd.md` §5.
