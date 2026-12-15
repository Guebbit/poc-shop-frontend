---
source: src/modules/tasks/tests/record-routes.spec.ts
source_sha256: 50c136fc4aa59e0709ec44e0edf48c95394d84f8638e9ac7313dfd0a3e001228
context_sha256: 7d3c709dab09832c786bab90a454a90a2073403e71f99e5531dda7f6a2e14c65
generated_at: 2026-12-14T13:02:29.153040+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/record-routes.spec.ts

## Purpose
Vitest spec for the record-route registry in `../record-routes`. It checks how link types are looked up and registered, and that the tasks module's `setup` registers the account page.

## Key elements
- **Lookup test**: `recordRouteOf` returns the registered target for a known link type. For unknown types and for prototype names such as `toString`, it returns nothing (the test asserts `toBeUndefined`).
- **Accumulation test**: successive `registerRecordRoutes` calls add to earlier registrations, so earlier entries (`first`) stay resolvable after a later call (`second`).
- **Duplicate test**: registering a link type that is already registered throws `Record link type "dup" is declared by more than one module.` The first registration (`FirstTarget`) is kept.
- **Setup test**: after `tasksModule.setup()`, `recordRouteOf('user')` returns `'UserTarget'`.

## Relationships
- `../record-routes` supplies `registerRecordRoutes` and `recordRouteOf`, the API under test.
- `../module` supplies the default export `tasksModule`. Its `setup()` is called in the last test to confirm it registers the `user` route.

## Notes
- No test resets the registry. Tests use distinct link types (`thing`, `first`, `second`, `dup`) to avoid colliding with each other.
- The setup test calls `tasksModule.setup()` once and expects `user` to resolve. A second `setup()` call would register `user` again, so it would presumably hit the duplicate error.
