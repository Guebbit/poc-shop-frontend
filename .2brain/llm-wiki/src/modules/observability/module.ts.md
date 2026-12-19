---
source: src/modules/observability/module.ts
source_sha256: 022f71a93f643cf8c56f26cd2c11367a1547d3d613cc91d21fbc01761e4af694
context_sha256: a5d1e041e4cfa44816c2096244c18e112b2ec683967d04e2e920f0d4e92fae35
generated_at: 2026-12-19T11:31:36.857169+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/module.ts

## Purpose
Module manifest for the `observability` domain. It default-exports an object that `satisfies AppModule` from `@/kernel/registry`. The object bundles the domain's routes, nav entries, response-schema loader, locale loaders and a profile-page slot contribution, and the kernel registry uses it to wire the module in. The module covers three screens over one backend pairing: the admin observability console, the site audit trail, and the realtime SSE playground.

## Key elements
- **`name: 'observability'`**: the module identifier.
- **`routes`**: imported from `./routes` and passed through unchanged.
- **`navigation`**: three entries, all in the `admin` section and all using `plural: 1`:
  - `RealtimePlayground` (order 30, `Radio` icon)
  - `Admin` (order 40, `LayoutDashboard` icon)
  - `AuditLog` (order 41, `ScrollText` icon)
- **`responseSchemas`**: lazy import of `adminResponseSchemas` from `./response-schemas`.
- **`locales`**: lazy `en` and `it` JSON dictionaries, wrapped with the kernel's `dictionary` helper.
- **`slots['profile-sections']`**: contributes a `defineAsyncComponent` of `src/modules/observability/components/ProfileConsultations.vue`. This is the person's own "who opened my data" card.
- **`devBlocks`**: documentation blocks shown only when `import.meta.env.DEV` is true, and `undefined` otherwise. There are two blocks:
  - "Health and figures", linked to `docs/modules/observability.md`, with lines for the `Admin` and `RealtimePlayground` routes plus a server-only line about Prometheus text and alert rules.
  - "Who did what", with `module: 'audit-logs'`. It has lines for the `AuditLog`, `Admin` and `Profile` routes (the last with `routeOf: 'account'`) and a server-only line about 180-day audit retention (`NODE_AUDIT_RETENTION_DAYS`).

## Relationships
- **`src/modules/observability/routes.ts`**: supplies the route definitions. The nav entry names (`RealtimePlayground`, `Admin`, `AuditLog`) match route names, and the `devBlocks` lines reference the same names.
- **`src/modules/account/module.ts`**: this module fills `account`'s `profile-sections` slot, and the dev block links to account's `Profile` route via `routeOf: 'account'`. The card reads its own endpoint and no store, so `account` never names this module.
- **`scripts/audit/spec-gaps/SKILL.md`**: a graph neighbor. The manifest itself does not reference it.

## Notes
- **Access split**: the console and playground are platform-`operator`-only, and the audit trail requires `read:AuditLog` (the site `admin`'s). `canAccess` therefore shows each nav entry to a different audience.
- **Self-contained**: the module imports no sibling module and reads the observability and audit-logs endpoints directly. It is designed to be deleted cleanly by downstream projects that have no ops dashboard.
- **Bundle size**: schemas, locales and the profile card are lazy-loaded so they stay out of the eager entry chunk.
- **Dev-only text**: Vite folds `import.meta.env.DEV` to false in a build, so the `devBlocks` text does not reach production.
- The file's doc comment points to `docs/modules/observability.md` (§ "Its neighbourhood") for the context map, and classifies the module as subdomain `generic`.
