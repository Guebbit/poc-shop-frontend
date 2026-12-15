---
source: src/modules/observability/module.ts
source_sha256: 022f71a93f643cf8c56f26cd2c11367a1547d3d613cc91d21fbc01761e4af694
context_sha256: 3a2fed1512b85dfc97a7f58ff8c50dc0d5bdc77a2634d4a5a64d075e6026f745
generated_at: 2026-12-14T11:45:28.756533+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/module.ts

## Purpose
Module manifest for the observability domain. It default-exports an `AppModule` object that registers this module with the kernel's registry. The object holds the module's routes, nav entries, response-schema loader, locale loaders and one UI slot contribution. It covers an admin ops console (service health, KPIs, the platform's audit log), the site's audit trail, and a realtime SSE playground.

## Key elements
- **Default export** `{ ... } satisfies AppModule`, with `name: 'observability'`.
- **`routes`**: imported from `./routes` and passed through unchanged.
- **`navigation`**: three entries, all in the `admin` section.
  - `RealtimePlayground` (order 30, `Radio` icon).
  - `Admin` (order 40, `LayoutDashboard` icon).
  - `AuditLog` (order 41, `ScrollText` icon).
  - Each uses a `navigation.label-*` i18n key and `plural: 1`.
- **`responseSchemas`**: lazy `import('./response-schemas')`, which resolves to `adminResponseSchemas`.
- **`locales`**: lazy `en` and `it` JSON dictionaries, wrapped with `dictionary` from `@/kernel/registry`.
- **`slots['profile-sections']`**: one `defineAsyncComponent` loading `src/modules/observability/components/ProfileConsultations.vue`. This is the "who opened my data" card.
- **`devBlocks`**: dev-only documentation blocks, `undefined` when `import.meta.env.DEV` is false. They are "Health and figures" and "Who did what" (the latter tagged `module: 'audit-logs'`). Lines link to routes (`Admin`, `RealtimePlayground`, `AuditLog`, `Profile`) or are marked `serverOnly`.

## Relationships
- **`./routes`** (`routes.ts`): supplies the route definitions. The nav entry names (`RealtimePlayground`, `Admin`, `AuditLog`) refer to routes defined there.
- **`src/modules/account/module.ts`**: this module fills `account`'s `profile-sections` slot. One `devBlocks` line also links to account's `Profile` route through `routeOf: 'account'`. The file's docs say `account` never names this module, and the card reads its own endpoint rather than a store.
- **`@/kernel/registry`**: provides the `AppModule` type and the `dictionary` helper.

## Notes
- Access is split by audience. The console and playground are platform-`operator`-only, and the audit trail is `read:AuditLog` (the site `admin`'s). `canAccess` shows each entry to a different audience.
- The module imports no sibling module and reads the observability and audit-logs endpoints directly. It can therefore be deleted without affecting any other domain. The file's docs call it the first thing a downstream project without an ops dashboard removes.
- The `devBlocks` text is dropped from production builds because Vite folds `import.meta.env.DEV` to false.
- The response schemas, locales and profile card are all lazy-loaded to keep them out of the eager entry chunk.
- The file marks the subdomain as `generic`. More context is in `docs/modules/observability.md`.
