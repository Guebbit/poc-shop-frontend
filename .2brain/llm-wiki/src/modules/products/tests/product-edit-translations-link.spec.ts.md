---
source: src/modules/products/tests/product-edit-translations-link.spec.ts
source_sha256: d607ba5eeb7a10f852c71ed96f803403581167b04bdf4f882b0ae2237cf7b289
context_sha256: e1dfab59413bfc98555018238c968ba839ee406e321d3098a0d7f5637aea0f6d
generated_at: 2026-12-19T11:40:42.277751+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-edit-translations-link.spec.ts

## Purpose
A Vitest spec that checks `ProductEdit.vue`'s link to the generic translations screen doesn't assume the `EntityTranslations` route exists. A build without the optional `locales` module used to throw while resolving that route name. The spec proves the page renders without the link when the route is missing. It also proves the link still appears when the route and permission are both present.

## Key elements
- `modulesWithoutLocales`: `enabledModules` filtered to drop the module named `locales`.
- `routerWithTranslations`: a memory-history router under `/:locale`. Its children come from `collectModuleRoutes(enabledModules)`, so it includes `locales`.
- `routerWithoutTranslations`: the same router built from `modulesWithoutLocales`, so `EntityTranslations` is unknown.
- `ADMIN_PRODUCT`: an `aProduct(...)` fixture (`id: 'p1'`, title "Widget", price 9.99 EUR, empty `translations`) used as the admin record the edit page loads.
- `signInWithTranslationsPermission()`: signs in through `signInForTest()`. It then sets an `editor` viewer and a CASL `tenantAbility` that allows `read` on `Translation`. This keeps the route check separate from the permission check.
- `beforeEach`: sets a fresh Pinia, resets the mocked `orvalMutator`, and loads the `en` locale. The mock answers `/locales` and `GET /products/p1` with `parseOrvalFixture` payloads, and returns `undefined` for anything else.
- Tests:
  - "renders with no throw, and no link": mounts `ProductEdit` on the router without the route. It asserts mounting doesn't throw and `[data-test=translations-link]` is absent.
  - "shows the link": mounts on the full router and asserts `[data-test=translations-link]` exists.

## Relationships
- `src/modules/products/views/ProductEdit.vue`: the component under test, mounted with `props: { id: 'p1' }` plus the router, Vuetify and i18n plugins.
- `src/modules/products/tests/product-fixtures.ts`: supplies `aProduct` for the product payload.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time, before the mocks and routers are set up.
- `tests/support/unit/fixtures-locales.ts`: supplies `aLanguage()` for the `/locales` response.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates the mocked HTTP responses against the schema for the given method and path.
- `tests/support/unit/fake-session.ts`: `signInForTest()` creates the signed-in session.

## Notes
- `@/infrastructure/http` is mocked with `vi.mock`, so `orvalMutator` is a `vi.fn()`. All network behavior comes from the `beforeEach` implementation.
- The routers are module-level constants shared across tests, and the tests push their own routes before mounting.
- The first test calls `mount` once inside `expect(...).not.toThrow()` and again to get a wrapper to inspect.
