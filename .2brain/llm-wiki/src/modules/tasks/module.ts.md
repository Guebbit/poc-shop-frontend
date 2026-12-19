---
source: src/modules/tasks/module.ts
source_sha256: 28ceecb7727033eeee245b2e1e02eb84db430075431683cc3e53e746e3b2c0a6
context_sha256: 1409a1ec2728d9ea945acdc63be1b8095bf4f2119ce602e8942ff8ea0ca95a22
generated_at: 2026-12-19T11:48:53.594164+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/module.ts

## Purpose
Module manifest for the `tasks` module. It registers the module's routes, navigation entries, response schemas, locale loaders, a privacy-page slot contribution and a setup hook with the app's module registry. The module provides a public contact form and a staff-only tasks inbox. It depends on no other domain module and is marked subdomain `generic`.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest object. Its fields are:
  - `name: 'tasks'` and `loadingKeys: ['tasks']`.
  - `routes`, imported from `src/modules/tasks/routes.ts`.
  - `setup`: calls `registerRecordRoutes({ user: 'UserTarget' })`. This sets the staff page that opens for a task linked to an account.
  - `navigation`:
    - `Contact`: main section, order 95, `Mail` icon.
    - `TaskInbox`: admin section, order 45, `Inbox` icon, with `badge: () => useTaskBadge()`.
    - `Helpdesk`: admin section, order 46, `LifeBuoy` icon. It is added only when `helpdeskUrl` is truthy.
  - `responseSchemas`: lazily imports `tasksResponseSchemas` from `./response-schemas`.
  - `slots['privacy-sections']`: an async-loaded `src/modules/tasks/components/TasksPrivacyItem.vue`. It supplies the privacy-page text about copies of contact-form messages.
  - `locales`: lazy `en` and `it` JSON dictionaries, wrapped with `dictionary`.
  - `devBlocks`: development-only (`import.meta.env.DEV`) documentation blocks. They link to `docs/modules/tasks.md` and the `Contact` and `TaskInbox` routes. Otherwise the value is `undefined`.
- **Type augmentations**:
  - `RuntimeConfig.ZAMMAD_URL?` is added by merging into `src/infrastructure/runtime-config.ts`. It is the helpdesk address as a container value.
  - `ImportMetaEnv.VITE_ZAMMAD_URL?` is the build-time equivalent.

## Relationships
- `src/modules/tasks/routes.ts`: provides the `routes` array and `helpdeskUrl`. The `Helpdesk` nav entry depends on `helpdeskUrl`, because the route behind it exists only when a helpdesk URL is set.
- `src/modules/tasks/composables/use-task-badge.ts`: supplies the badge for the `TaskInbox` nav entry. It is tested in `src/modules/tasks/tests/task-badge.spec.ts`.
- `src/modules/tasks/record-routes.ts`: supplies `registerRecordRoutes`, called in `setup`. It is tested in `src/modules/tasks/tests/record-routes.spec.ts`. The `shop-tasks` module registers the shop's record routes against the same mechanism, according to the code comment.
- `src/modules/shop-tasks/module.ts`: a sibling module that registers its own record routes (per the comment in `setup`).
- `src/modules/tasks/tests/detail-view.spec.ts`: a test for the tasks views. The module file does not reference it directly.
- `src/modules/notifications/module.ts` and `scripts/audit/spec-gaps/SKILL.md`: related in the graph, but this file has no direct interaction with either.

## Notes
- The privacy slot targets the `site` module's privacy page.
- Because of declaration merging, the `declare module` block must name the exact module path that declares `RuntimeConfig`.
- The comments say that deleting this module's folder removes both helpdesk-URL names.
