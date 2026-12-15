---
source: src/modules/shop-tasks/tests/record-link.spec.ts
source_sha256: bdfecb197f6f0da55c51103c19ae7600843dc56132b1f629d7e0a74c731045d2
context_sha256: 1a417a0fac089328ce8758674db4642b6276d93c6283c03546a829bc61960cda
generated_at: 2026-12-14T12:42:42.225453+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/tests/record-link.spec.ts

## Purpose
A Vitest spec checking that the `recordRoutes` the shop-tasks module registers let a task page link to a shop record. An order task links to the staff order page, and a return task links to the staff return page. The app's real router resolves each link to that record's own address.

## Key elements
- **Module setup**: calls `wireModulesIntoCore()`, then `shopTasksModule.setup()`. The setup call is needed because the wiring helper does not run each module's `setup`, and the record routes come from `setup`.
- **`router`**: a real `vue-router` router with a memory history. It has one `/:locale` route that renders `RouterView`. Its children are `collectModuleRoutes(enabledModules)`.
- **Test `a task linked to a shop record`**: an `it.each` over two cases:
  - `order`, id `o9`, expected href `/en/orders/o9`
  - `return`, id `r9`, expected href `/en/returns/r9`

  For each case it takes these steps:
  1. It looks up the route name with `recordRouteOf(type)`.
  2. It builds a link target with `linkIfRouted(router, routeName, { id })`.
  3. It asserts the target is defined.
  4. It resolves the target with `router.resolve`, adding `locale: 'en'` to the params, and compares `.href` with the expected path.

## Relationships
- **`../module` (`src/modules/shop-tasks/module.ts`)**: the spec imports its default export, `shopTasksModule`, and calls `setup()` on it. That call registers the record routes under test.
- **`tests/support/unit/wire-modules.ts`**: supplies `wireModulesIntoCore()`, which the spec calls before `setup()` to wire modules into the core.

## Notes
- Call order matters. `wireModulesIntoCore()` runs first, then `setup()`, both at import time and before the tests.
- The router is built from `enabledModules`, not a stub, so the test relies on the real order and return routes being enabled in the build.
- `locale` is merged into the params at resolve time, because the routes sit under `/:locale`.
