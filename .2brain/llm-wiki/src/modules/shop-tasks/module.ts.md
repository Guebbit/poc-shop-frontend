---
source: src/modules/shop-tasks/module.ts
source_sha256: 1e735217883c88465763a2c1b042515381166755ad964e4d7244130266f381a8
context_sha256: 1bdca672fbe8b4de2e254def10ff09edb982bfd5e917db62a6a45a2cb23a8ea9
generated_at: 2026-12-14T12:41:21.308039+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/module.ts

## Purpose
Manifest for the `shop-tasks` client module. It declares no routes and no menu entry. It supplies the shop's wording and links for notifications shown in the core's bell, the shop's half of the task labels (`task-kind`, `task-category`, `task-link`) that the tasks screens read, and a feed for the staff nav badge counts (`GET /shop-tasks/summary`, read through `@/kernel/work-counts`).

## Key elements
- **Default export** is an `AppModule` object (`satisfies AppModule`) with `name: 'shop-tasks'`. Its subdomain is `supporting`.
- **`routes: []`** means the module adds no routes.
- **`setup()`** does two things:
  - It calls `registerRecordRoutes({ order: 'OrderTarget', return: 'ReturnTarget' })`. This maps task record links to the staff order and return pages.
  - It lazily imports `@/modules/notifications` and calls `registerNotices(shopNotices)`. A failure is logged with `logger.error` and not thrown.
- **`responseSchemas`** lazily loads `shopTasksResponseSchemas` from `./response-schemas`.
- **`locales`** lazily loads the `en` and `it` JSON dictionaries.
- **`slots['app-bar']`** mounts the async component `src/modules/shop-tasks/components/ShopWorkFeed.vue`. It renders nothing and acts as the feed behind the nav badges.
- **`devBlocks`** is development-only (gated on `import.meta.env.DEV`, so it is `undefined` in production builds). It holds a doc-panel entry pointing to `docs/modules/shop-tasks.md`.

## Relationships
- **`src/modules/notifications/module.ts`**: `setup` registers `shopNotices` into the notifications registry through `registerNotices`. The bell and its store belong to that module.
- **`src/modules/shop-tasks/notices.ts`**: provides `shopNotices`, the wording and links for the `shop-tasks.*` notification codes.
- **`src/modules/tasks/module.ts`**: `registerRecordRoutes` is imported from `@/modules/tasks`. It fills the tasks registry with the order and return targets.
- **`src/modules/shop-tasks/tests/record-link.spec.ts`**: a test in the same module, listed as a graph neighbor.

## Notes
- The notifications import is deliberately lazy. The notifications barrel carries the bell's store, which the first-paint budget (`tests/cross-cutting/entry-chunk-budget.spec.ts`) keeps out of the entry chunk. The registry is reactive, so rows rendered before registration are worded once it completes.
- A link names a sibling module's route, and the bell binds it only when that route exists in the build. Removing the sibling removes the link and nothing else.
- Removing this module only leaves the shop's notices with generic wording. It does not break the bell or the tasks inbox.
