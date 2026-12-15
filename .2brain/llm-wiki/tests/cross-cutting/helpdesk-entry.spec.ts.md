---
source: tests/cross-cutting/helpdesk-entry.spec.ts
source_sha256: 80f4eb5cd92c951b6b45ff5c09220797fc95ee69d56148a2697344f1b4349073
context_sha256: 3d0d447f0f51a40ca441e3c78ab9505e1d50054ff882c8e4a49d7f872b93a0ea
generated_at: 2026-12-14T13:37:11.506766+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/helpdesk-entry.spec.ts

## Purpose
End-to-end Vitest spec for the staff "Helpdesk" admin-menu entry from the `tasks` module. It uses the real tasks manifest, module registry, vue-router and `canAccess`, so the result matches what `AppNavigation` renders. `AppNavigation` resolves each entry with `router.resolve({ name }).meta` and filters it through `canAccess`. The file is marked `// requires-module: tasks`.

## Key elements
- `mountTasks(url)` stubs `VITE_ZAMMAD_URL`, resets modules, and dynamically imports `@/modules/tasks/module` and the registry. It then builds a memory-history router. The module's routes are mounted as children of a `/` shell route, because module routes are relative. It returns `{ router, navigation }`.
- `visibleAdminEntries(url, visitor)` mounts the module, keeps navigation entries with `section === 'admin'`, and filters them with `canAccess`. `can` is backed by a list of `"action subject"` strings, and `isAuth` is passed through. It returns the visible route names.
- `afterEach` calls `vi.unstubAllEnvs()` and `vi.unstubAllGlobals()`, then `vi.resetModules()`.
- Test cases in `describe('the staff Helpdesk entry')`:
  - Shown to an authenticated user with `read Task` when the URL is set.
  - Hidden from a signed-in user with only `read Order`.
  - Hidden from a guest.
  - Absent for everyone when the URL is `''`.
  - Entering `Helpdesk` calls `location.assign('https://help.example.com')` and leaves the current route at `/contact`.

## Relationships
- Imports `canAccess` from `@/kernel/route-access`. It imports `collectModuleNavigation` and `collectModuleRoutes` and the `AppModule` type from `@/kernel/registry`. It imports the tasks module from `@/modules/tasks/module`.
- The neighbor `src/modules/shop-tasks/tests/notices.spec.ts` is related through the dependency graph. This file doesn't reference it directly.

## Notes
- Each helper call re-imports the modules after `vi.resetModules()`, so the env var is read from a fresh load every time.
- The last test stubs the global `location` with only an `assign` mock. Entering the route redirects externally and does not navigate in-app.
