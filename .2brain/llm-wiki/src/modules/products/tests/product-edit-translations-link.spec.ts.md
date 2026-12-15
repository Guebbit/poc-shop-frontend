---
source: src/modules/products/tests/product-edit-translations-link.spec.ts
generated_at: 2026-12-14T12:27:58.792835+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-edit-translations-link.spec.ts

## Purpose
Vitest spec that checks `ProductEdit.vue`'s link to the generic translations screen doesn't assume the `EntityTranslations` route exists. A build without the optional `locales` module used to throw when resolving the link against an unknown route name. This spec proves the page renders without the link in that case, and that the link still appears when the route exists and the user has permission.

## Key elements
- `modulesWithoutLocales`: `enabledModules` filtered to drop the module named `locales`.
- `routerWithTranslations`: memory-history router under `/:locale`, with children from `collectModuleRoutes(enabledModules)`, so it includes `locales`.
- `routerWithoutTranslations`: the same router built from `modulesWithoutLocales`, so `EntityTranslations` is undefined.
- `ADMIN_PRODUCT`: an `aProduct(...)` fixture (id `p1`, title "Widget", price `9.99` EUR) that the edit page hydrates from.
- `signInWithTranslationsPermission()`: calls `signInForTest()`, sets an `editor` viewer on the session store, and sets `tenantAbility` to a CASL ability allowing `read` on `Translation`. This keeps the route check separate from the ability check.
- `beforeEach`: creates a fresh Pinia, resets the mocked `orvalMutator`, and loads the `en` locale. The mock answers `GET /locales` and `GET /products/p1` with `parseOrvalFixture` output, and resolves `undefined` for anything else.
- Test "renders with no throw, and no link": mounts `ProductEdit` on the router without the route. It asserts the mount doesn't throw and that `[data-test=translations-link]` doesn't exist.
- Test "shows the link": mounts on the full router and asserts `[data-test=translations-link]` exists.

## Relationships
- `src/modules/products/views/ProductEdit.vue`: the component under test.
- `src/modules/products/tests/product-fixtures.ts`: supplies `aProduct` for the admin record.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time, before the mocks and routers are set up.
- `tests/support/unit/fixtures-locales.ts`: `aLanguage()` builds the `/locales` response.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` builds the mocked `/locales` and `/products/p1` responses.
- `tests/support/unit/fake-session.ts`: `signInForTest()` provides the signed-in session.
- It also imports from `@/kernel/registry` (`collectModuleRoutes`), `@/modules` (`enabledModules`), `@/i18n`, and `@/ui/vuetify`, and uses the session store from `@/infrastructure/session.ts`. The `@/infrastructure/http` module is mocked so `orvalMutator` is a mock function.

## Notes
- The tests count on `enabledModules` including a module named `locales`. If that module is renamed or removed, the "with route" case would no longer exercise the intended path.
- The no-route test calls `mount` twice: once inside `expect(...).not.toThrow()`, then again to get a wrapper. The first mounted wrapper is never unmounted.
- The `flushPromises()` call lets the mocked HTTP responses settle before the link lookup.
