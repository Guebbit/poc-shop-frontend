---
source: src/modules/tasks/module.ts
source_sha256: 28ceecb7727033eeee245b2e1e02eb84db430075431683cc3e53e746e3b2c0a6
context_sha256: 1a97931eab12b984778c7431e7cffd48aa3401d174f5d775f93755d2e44376f0
generated_at: 2026-12-14T12:59:05.444611+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/module.ts

## Purpose
Module manifest for the `tasks` module. It registers the module's routes, navigation entries, response schemas, privacy-page slot contribution and locale loaders with the app's module registry. The module provides a public contact form and an admin tasks inbox. It declares no dependencies on other modules.

## Key elements
- **Default export** is an object that `satisfies AppModule`, named `tasks`. Its fields:
  - `routes`: imported from `./routes`.
  - `navigation`: three entries.
    - `Contact`: `main` section, order 95, `Mail` icon.
    - `TaskInbox`: `admin` section, order 45, `Inbox` icon. Its `badge` calls `useTaskBadge()`.
    - `Helpdesk`: `admin` section, order 46, `LifeBuoy` icon. It is added only when `helpdeskUrl` is truthy.
  - `setup`: calls `registerRecordRoutes({ user: 'UserTarget' })`.
  - `loadingKeys`: `['tasks']`.
  - `responseSchemas`: lazily imports `tasksResponseSchemas` from `./response-schemas`.
  - `slots['privacy-sections']`: an async-loaded `src/modules/tasks/components/TasksPrivacyItem.vue`.
  - `locales`: lazy `en` and `it` JSON dictionaries, wrapped with `dictionary`.
  - `devBlocks`: dev-only documentation blocks, set only when `import.meta.env.DEV` is true and `undefined` otherwise.
- **Module augmentations**:
  - `RuntimeConfig` in `src/infrastructure/runtime-config.ts` gains optional `ZAMMAD_URL`.
  - The global `ImportMetaEnv` gains optional `VITE_ZAMMAD_URL`.
  - These are the helpdesk address as a container value and as a build-time value.

## Relationships
- `src/modules/tasks/routes.ts`: supplies `routes` and `helpdeskUrl`. `helpdeskUrl` decides whether the `Helpdesk` nav entry exists.
- `src/modules/tasks/composables/use-task-badge.ts`: supplies `useTaskBadge`, used as the `TaskInbox` badge.
- `src/modules/tasks/record-routes.ts`: supplies `registerRecordRoutes`, called in `setup`.
- `src/modules/shop-tasks/module.ts`: a comment says `shop-tasks` registers the shop's records for the same mechanism. This file registers only the `user` target.
- `src/modules/tasks/tests/*` (`detail-view.spec.ts`, `record-routes.spec.ts`, `task-badge.spec.ts`): specs for the module's detail view, record routes and badge.
- `src/modules/notifications/module.ts`: a graph neighbor. This file does not reference it directly.

## Notes
- `devBlocks` is evaluated at build time, so the text does not reach production builds.
- The `Helpdesk` navigation entry depends on the deployment setting a helpdesk URL. The comment says the route behind it exists only in that case.
- The `RuntimeConfig` augmentation names that interface in the augmented module itself, because declaration merging only works against the exact interface it declares.
- The doc comment says the module contributes one thing to `site`'s privacy page, through the `privacy-sections` slot. It points to `docs/modules/tasks.md` for the context map. Its subdomain is `generic`.
