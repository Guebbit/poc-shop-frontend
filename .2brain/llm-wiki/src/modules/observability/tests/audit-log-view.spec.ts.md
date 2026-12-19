---
source: src/modules/observability/tests/audit-log-view.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T11:46:45.445275+00:00
=======
generated_at: 2026-12-19T06:21:18.598446+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/audit-log-view.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest spec for the `AuditLog.vue` page. It checks one thing: the page reads `target` from its own query string and passes it directly to `AdminAuditTab`. This means a "History" link (from `UserTarget.vue`) and the plain `/audit` nav entry both land on the same page, scoped correctly. `AdminAuditTab` is stubbed here, and its own fetching is tested in `admin-audit-tab.spec.ts`.

## Key elements
- `router`: a memory-history router with a `/:locale` parent route (`RouterView`). Its children come from `collectModuleRoutes(enabledModules)`, so the real module routes are used.
- `mountAuditLog()`: mounts `AuditLog` with the router, Vuetify and i18n plugins. `AdminAuditTab` is stubbed with `true`.
- `beforeEach`: calls `loadLocale('en')`.
- Test "with no target query param": navigates to `/en/audit`. It expects `AdminAuditTab` to get `endpoint === 'tenant'` and the `target` prop to satisfy `toBeUndefined()`, which means the site's whole trail.
- Test "with a target query param": navigates to `/en/audit?target=o1`. It expects `AdminAuditTab`'s `target` prop to be `'o1'`.

## Relationships
- `src/modules/observability/views/AuditLog.vue`: the component under test. It is imported as `../views/AuditLog.vue` and mounted by `mountAuditLog()`.
- `src/modules/observability/components/AdminAuditTab.vue`: stubbed in the mount and used with `getComponent` to inspect the props `AuditLog` passes to it.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the router is built. This registers the modules with the core.
- It also uses the app's real `i18n`/`loadLocale`, the `vuetify` plugin, `collectModuleRoutes` from the kernel registry, and `enabledModules`.

## Notes
- Because `wireModulesIntoCore()` runs at import time and the routes come from `enabledModules`, the tests depend on the observability module being enabled and its audit route being registered under `/:locale`.
- Both tests return the `router.push` promise, so the route is resolved before mounting.
- Tests share a single module-level router, so the route state persists between tests.
>>>>>>> core
