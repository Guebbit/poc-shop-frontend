---
source: src/modules/observability/tests/audit-log-view.spec.ts
source_sha256: fa7670ca00eccb4baf041459e86fdffe574c61e956464ac1bad7db3ce0716880
context_sha256: 7c32ac69c8b8882d9577a56fb10d8abd93cfd4a1ae8573b1e0378d2ee974857e
generated_at: 2026-12-19T11:32:01.032497+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/audit-log-view.spec.ts

## Purpose
Unit spec for the `AuditLog.vue` page. It checks one behavior: the page reads `target` from its own query string and passes it straight to `AdminAuditTab`. This means a "History" link (from `UserTarget.vue` or `OrderTarget.vue`) and the plain `/audit` nav entry both land on the same page, scoped correctly. `AdminAuditTab` is stubbed here, and its fetching is covered by `admin-audit-tab.spec.ts`.

## Key elements
- `router`: a memory-history `vue-router` instance. It has a `/:locale` route using `RouterView`, with children from `collectModuleRoutes(enabledModules)`, so the real module routes are used.
- `mountAuditLog()`: mounts `AuditLog` with the router, Vuetify and i18n plugins. `AdminAuditTab` is stubbed with `stubs: { AdminAuditTab: true }`.
- `beforeEach`: calls `loadLocale('en')`.
- Test "with no target query param": pushes `/en/audit`. It expects the `AdminAuditTab` prop `endpoint` to be `'tenant'` and the `target` prop to satisfy `toBeUndefined()`, meaning the site's whole trail.
- Test "with a target query param": pushes `/en/audit?target=o1`. It expects the `target` prop to be `'o1'`, meaning one record's history.

## Relationships
- `src/modules/observability/views/AuditLog.vue`: the component under test. It is mounted with the real router, i18n and Vuetify.
- `src/modules/observability/components/AdminAuditTab.vue`: imported to stub the child and to locate it with `getComponent`, so its props can be asserted.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time, before the router is built. It wires the modules into the core so the route collection works.

## Notes
- The router is created once at module level and shared by both tests. Each test navigates with `router.push` before mounting.
- The `endpoint: 'tenant'` assertion is made only in the no-target test.
