---
source: src/modules/shop-tasks/module.ts
source_sha256: 1e735217883c88465763a2c1b042515381166755ad964e4d7244130266f381a8
context_sha256: 89c29d32b53336c5d6bbd3a2dabb5c79a494dbd1724a30de1d5a82c758cad433
generated_at: 2026-12-19T11:42:50.617589+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/module.ts

## Purpose
Module manifest for the shop's staff work on the client. It declares no routes and no menu entry. It supplies the wording and links for the shop's notification codes (`shop-tasks.*`) shown in the core's bell, and the shop's half of the task labels (`task-kind`, `task-category`, `task-link`) that the tasks screens read. It also hosts the feed for the staff nav badge counts (`GET /shop-tasks/summary`, consumed through `@/kernel/work-counts`).

## Key elements
- **Default export** (`satisfies AppModule`), named `'shop-tasks'`, subdomain `supporting`.
- **`routes: []`**: the module contributes no pages.
- **`devBlocks`**: a development-only docs block ("The shop's staff work", pointing to `docs/modules/shop-tasks.md`). It is `undefined` in production builds because `import.meta.env.DEV` is folded to false.
- **`setup`**:
  - Calls `registerRecordRoutes({ order: 'OrderTarget', return: 'ReturnTarget' })`. This maps task links on orders and returns to staff pages.
  - Lazily imports `@/modules/notifications` and calls `registerNotices(shopNotices)`. Failures are caught and logged with `logger.error`.
- **`responseSchemas`**: lazy-loads `shopTasksResponseSchemas` from `./response-schemas`.
- **`locales`**: lazy-loaded `en` and `it` JSON dictionaries.
- **`slots['app-bar']`**: an async `ShopWorkFeed.vue` component. It is mounted with the shell and renders nothing. It feeds the nav badge counts.

## Relationships
- **`src/modules/notifications/module.ts`**: this module depends on `notifications`. It registers its notices into that module's registry through the lazily imported `registerNotices`.
- **`src/modules/shop-tasks/notices.ts`**: provides `shopNotices`, the wording and links registered in `setup`.
- **`src/modules/tasks/module.ts`**: this module depends on `tasks`. It fills the tasks registry through `registerRecordRoutes`, imported from `@/modules/tasks`.
- **`src/modules/shop-tasks/tests/record-link.spec.ts`**: a spec in this module's test folder. It is related to the record-link behavior wired in `setup`.
- **`scripts/audit/spec-gaps/SKILL.md`**: an audit script doc linked in the graph. The file content shows no direct interaction.

## Notes
- The notifications import is lazy on purpose. The notifications barrel carries the bell's store, which the first-paint budget (`tests/cross-cutting/entry-chunk-budget.spec.ts`) keeps out of the entry chunk. The notice registry is reactive, so rows rendered before registration are worded once it completes.
- A notice link names a sibling module's route. The bell binds it only if that route ships in the build, so removing the sibling removes the link and nothing else.
- Deleting this module leaves the shop's notices with a generic notification wording. It does not break the bell or the tasks inbox.
