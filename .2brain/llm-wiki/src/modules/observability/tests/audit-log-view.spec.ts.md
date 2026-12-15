---
source: src/modules/observability/tests/audit-log-view.spec.ts
generated_at: 2026-12-14T11:46:45.445275+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/audit-log-view.spec.ts

## Purpose
Unit test for the `AuditLog.vue` page. It checks one behavior: the page reads `target` from its own query string and passes it unchanged to `AdminAuditTab`. This means a "History" link (from `UserTarget.vue` or `OrderTarget.vue`) and the plain `/audit` nav entry both show the correctly scoped page. `AdminAuditTab` is stubbed, because its fetching is covered by `admin-audit-tab.spec.ts`.

## Key elements
- `wireModulesIntoCore()`: called at module load, before the router is built.
- `router`: a memory-history router with a `/:locale` parent route (`RouterView`). Its children come from `collectModuleRoutes(enabledModules)`, so the test uses the real module routes.
- `mountAuditLog()`: mounts `AuditLog` with the router, Vuetify and i18n plugins, and `AdminAuditTab` stubbed.
- `beforeEach`: loads the `en` locale.
- Test "with no target query param": navigates to `/en/audit`. It expects `AdminAuditTab` to get `endpoint` = `'tenant'` and the `target` prop to be unset (`toBeUndefined`).
- Test "with a target query param": navigates to `/en/audit?target=o1`. It expects `AdminAuditTab`'s `target` prop to be `'o1'`.

## Relationships
- `src/modules/observability/components/AdminAuditTab.vue`: stubbed. It is imported only so `getComponent` can find the stub and read its props (`endpoint`, `target`).
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`, which sets up module wiring so the real module routes resolve.
- The component under test, `AuditLog.vue` (imported from `../views/AuditLog.vue`), is mounted with the real `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` (`collectModuleRoutes`) and `@/modules` (`enabledModules`).

## Notes
- Only `AdminAuditTab` is stubbed. The router, i18n and Vuetify are the real ones.
- Each test pushes a route before mounting, so the query string is already in place when `AuditLog` mounts.
