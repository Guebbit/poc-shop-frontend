---
source: src/modules/tasks/record-routes.ts
source_sha256: 7b54a378434920edbb81755dc859388e88faa689ab8bd8266b88820fa03bcdff
context_sha256: ea7533bed4bc96b64edd9bc455b551194f6005baa5a6093910af04a9cb287d21
generated_at: 2026-12-14T12:59:11.970418+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/record-routes.ts

## Purpose
Holds the registry that maps a task link type (for example `user`) to the route name of the staff page that shows that record. The `tasks` module owns the registry. Other modules register their own record types from their `setup`, so `tasks` can link records without knowing which modules exist.

## Key elements
- `registeredRoutes` (module-private): a `Record<string, string>` of link type to route name. It starts empty and is replaced with a new object on each registration.
- `registerRecordRoutes(routes)`: adds a module's link-type-to-route-name entries. The route takes `{ id }`. It throws an `Error` if any type is already registered, so one module can't silently shadow another. The check runs over all the incoming types before anything is merged.
- `recordRouteOf(type)`: returns the registered route name for a link type, or `undefined` if no enabled module declared that type.

## Relationships
- `src/modules/tasks/index.ts` and `src/modules/tasks/module.ts` are neighbors in the same module. This file doesn't show how they use it.
- `src/modules/tasks/views/TaskDetail.vue` is the task page. This file is meant to supply the record route for a task's link. A task whose type has no registered route shows as plain text.
- `src/modules/tasks/tests/record-routes.spec.ts` is the spec for this file.

## Notes
- Registration is global module state. Registering a duplicate type throws rather than overwriting.
- Lookups use `Object.hasOwn`, so inherited keys such as `toString` are never returned as routes.
- A module that skips `registerRecordRoutes` isn't an error. Its linked tasks just render without a link.
