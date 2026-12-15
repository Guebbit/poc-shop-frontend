---
source: tests/unit/kernel/registry.spec.ts
source_sha256: 2325ecf887afa41168c0bed72dd047d90304c164b3c7f4ed2a29232cd27ea15e
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:54:18.929636+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/registry.spec.ts

## Purpose
Vitest unit tests for the module registry in `@/kernel/registry`, which decides what a given build consists of. The tests check that the collectors merge per-module contributions correctly and that misconfigurations fail loudly, with the offending name or path in the error message, instead of silently producing a broken app. The header comment says it mirrors a counterpart registry test in the paired backend boilerplate, with the same cases and field names but a different runtime.

## Key elements
- **Helpers**
  - `makeRoute(name)` builds a `RouteRecordRaw` whose name and path are both `name`.
  - `makeModule(name)` builds an `AppModule` with one route.
  - `withNav(name, navigation)` builds a module with one route plus navigation entries.
  - `STUB_ICON` is a placeholder for the required `icon` field.
  - `tourStep(tour, id)` builds a tour step with throwaway copy.
- **`collectModuleRoutes`**
  - Concatenates routes across modules.
  - Throws `Two routes declare the same name: "cart".` on a duplicate name.
- **`assertUniqueRoutes`**
  - Throws on a duplicate name, even when the paths differ.
  - Throws on a duplicate path (`Two routes declare the same path: ...`), even when the names differ.
  - Compares paths after normalisation, so `/cart/` clashes with `cart`.
  - Checks nested routes by full path, e.g. `account/profile`.
- **`collectModuleNavigation`**
  - Concatenates navigation entries.
  - Skips modules that have none.
  - Returns `[]` for no modules.
- **`sortNavigation`**
  - Sorts by `order`.
  - Entries without `order` go last.
  - Does not mutate its input.
- **`groupNavigation`**
  - Buckets entries into `main`, `account` and `admin`, with `main` as the default section.
  - Always returns all three keys, even when empty.
  - Sorts within each section.
  - Does not mutate its input.
- **`collectModuleLoadingKeys`**
  - Flattens the `loadingKeys` of modules that opt in.
- **`collectModuleTours`**
  - Concatenates tour steps.
  - Returns `[]` for no modules.
- **`collectModuleTourDefinitions`**
  - Merges `tourDefinitions` by id.
  - Throws `Tour "checkout" is declared by more than one module.` on a duplicate.
- **`collectModuleAuditTargets`**
  - Merges `auditTargets` by target type.
  - Throws `Audit target type "user" is declared by more than one module.` on a duplicate.
- **`collectModuleAuditFlags`**
  - Collects `auditFlags` in module order.
  - Returns `[]` when no module declares any.
  - Throws `Audit flag "ownOrder" is declared by more than one module.` on a duplicate.
- Also imported, with tests beyond the visible portion of the file: `collectModuleEventTargets`, `collectModuleLocaleOverrides`, `collectModuleSession`. The `SessionCredential` type comes from `@/infrastructure/session`.

## Relationships
No graph neighbors. The file imports only from `vitest`, `vue-router` (types), `@/kernel/registry`, and `@/infrastructure/session` (a type import).

## Notes
- Duplicate checks reject conflicts outright. The route-name test comment says vue-router would otherwise keep only the later route, silently.
- The "no modules at all" cases cover the end state where every domain module has been removed and the shell still renders its own menu.
- Collectors treat a module's optional contribution fields (`navigation`, `loadingKeys`, `tours`, `tourDefinitions`, `auditTargets`, `auditFlags`) as skippable when absent.
- Unranked navigation entries sort last so that a module with no `order` cannot jump ahead in the menu.
