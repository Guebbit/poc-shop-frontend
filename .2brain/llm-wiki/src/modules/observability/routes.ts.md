---
source: src/modules/observability/routes.ts
source_sha256: e387bd2a7bb89529130c85d3e9e120171851bd28d97a0e20c086871b3184ffeb
context_sha256: 840eca898568f5ed51876a11f0487eea6c174831c6a9f49265841077c468dca7
generated_at: 2026-12-14T11:45:49.049320+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/routes.ts

## Purpose
Route table for the observability domain. It declares three lazy-loaded pages: the platform-operator console (admin), the site's tenant-scoped audit log, and the realtime SSE playground over the same metrics stream. Each route is gated by `meta.access` and `meta.can`, and its view bundle loads only when a permitted visitor navigates to it.

## Key elements
- **Default export**: an array of `RouteRecordRaw`, checked with `satisfies RouteRecordRaw[]`. It has three records:
  - `admin` (name `Admin`): requires `access: 'auth'` and `can: ['read', 'ObservabilitySnapshot']`. Title key is `admin-page.page-title`. Loads `src/modules/observability/views/Admin.vue`.
  - `audit` (name `AuditLog`): requires `access: 'auth'` and `can: ['read', 'AuditLog']`. Title key is `audit-log-page.page-title`. It sets `customHero: true`, so `AuditLog.vue` renders its own `PageHeader`. That header shows a scoped record's id when `?target=` is set. `document.title` still uses the static title key. Loads `src/modules/observability/views/AuditLog.vue`.
  - `playground/realtime` (name `RealtimePlayground`): requires `access: 'auth'` and `can: ['read', 'ObservabilitySnapshot']`. Title key is `realtime-playground-page.page-title`. Loads `src/modules/observability/views/RealtimePlayground.vue`.

## Relationships
- `src/modules/observability/module.ts` is the module definition in the same directory. The file header says these routes are mounted under the app's module registry, so `module.ts` is presumably what consumes this table.
- `src/modules/observability/tests/routes.spec.ts` is the spec for this route table.

## Notes
- Paths are relative, with no leading slash. The parent module mount supplies the prefix.
- `admin` and `playground/realtime` share the `ObservabilitySnapshot` permission. The header describes this rule as platform-`operator`-only. `audit` uses the separate `AuditLog` permission, which the header describes as a tenant-scoped rule.
- Title values are i18n-style keys, not literal strings.
