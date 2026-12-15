---
source: src/modules/tasks/tests/routes.spec.ts
source_sha256: a182b87ed9729d78fcc25c59d7f8af9507da2904717e442099ceb76528641c59
context_sha256: d47ed4d6c744d8fac6f98382e08e60b20aa96731d767d4265db4e5fbe673b95d
generated_at: 2026-12-14T13:02:37.266355+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/routes.spec.ts

## Purpose
Vitest spec that pins the `meta.access` and `meta.can` of every route in the tasks module against a hard-coded table. A route that silently loses its `meta.access` would keep rendering and simply be open. In this module the access split is the point: the contact form is deliberately public, and the inbox and detail pages are not. The file also tests the conditionally registered `Helpdesk` route.

## Key elements
- **`tasks route access` (`it.each` table)**:
  - `Contact` has no `access` and no `can`, so it is public.
  - `TaskInbox` and `TaskDetail` have `access: 'auth'` and `can: ['read', 'Task']`.
  - Each case finds the route by `name`, asserts it exists, then checks `meta.access` and `meta.can`.
- **Unknown-route guard**: asserts the sorted route names are exactly `Contact`, `TaskInbox` and `TaskDetail`. A new route has to be added to this spec. This test runs against the statically imported table, so it doesn't see `Helpdesk` (see Notes).
- **`loadHelpdeskRoute(url)`**: stubs `VITE_ZAMMAD_URL` with `vi.stubEnv`, calls `vi.resetModules()`, dynamically re-imports `../routes`, and returns the `Helpdesk` record (or `undefined`).
- **`tasks helpdesk route` suite**:
  - With an empty URL, `Helpdesk` is absent.
  - With `https://help.example.com`, `Helpdesk` is present with `access: 'auth'` and `can: ['read', 'Task']`.
  - An `afterEach` hook unstubs the env vars and resets modules.

## Relationships
- Imports the default route array from `src/modules/tasks/routes.ts`. It is the only module under test.
- It imports `../routes` statically for the access table. It re-imports it dynamically for the helpdesk tests, to get a fresh evaluation under a different environment.

## Notes
- The helpdesk URL is read once at module load, which is why the helpdesk tests need `vi.resetModules()` and a dynamic import. The static import can't be re-evaluated.
- The static table and the "no unknown routes" test assume the helpdesk env var is not set in the default test environment. Otherwise a `Helpdesk` route would break the name-list assertion.
- The module doc says this file follows the same reasoning as the account module's equivalent spec.
