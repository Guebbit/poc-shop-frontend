---
source: src/modules/products/tests/product-create-release-date.spec.ts
source_sha256: e927cb55924db085795cb8b9e87b3ad082d113248286b3ef14b4ed28f1d22886
context_sha256: 163f5ecc4a5d82844d305d0bf05a3f26536c9d8fc45e7c8dc4e434848f71171b
generated_at: 2026-12-14T12:25:46.358955+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-create-release-date.spec.ts

## Purpose
Vitest spec for the product create form's release date. It checks two behaviors: a day the user enters is sent in the POST body as the plain `YYYY-MM-DD` string, and an empty field leaves the `releaseDate` key out of the body. The module doc gives the reason: a create has nothing to clear, and the contract's create body takes no `null`.

## Key elements
- `router`: a memory-history router mounted under `/:locale`. It uses the real module routes from `collectModuleRoutes(enabledModules)`.
- `LOCALES_RESPONSE`: the stubbed `GET /locales` answer. It has one active language (`aLanguage()`), with `en` as both default and fallback.
- `lastPost()`: returns the config of the most recent `orvalMutator` call whose `method` is `POST`. It throws `no POST was sent` if there is none.
- `beforeEach`: resets the Pinia store and the `orvalMutator` mock. The mock answers `/locales` and `POST` requests with fixtures run through `parseOrvalFixture`. The `POST` answer is `aProduct({ id: 'p2', title: 'New', price: '1.00' })`, parsed against `/products`. Any other call resolves to `undefined`. The hook then loads the `en` locale and routes to `/en/products/new`.
- `mountCreate()`: mounts `ProductCreate` with the real router, Vuetify and i18n.
- `submitCreate(releaseDate?)`: mounts the form and flushes promises. It types `New` into the title field, then types the release date if one was given. It submits the form and returns the `data` of the last POST.
- Tests: `'sends an entered day as the plain day, with no time and no zone'` enters `2027-03-15` and expects `data.releaseDate` to be exactly `'2027-03-15'`. `'leaves the key out when the field is empty'` expects `data.releaseDate` to be `undefined`.

## Relationships
- `src/modules/products/views/ProductCreate.vue`: the component under test. The spec drives its `[data-test=translation-title-field]` and `[data-test=product-release-date-field]` inputs and its `form`.
- `src/infrastructure/http/index.ts`: `orvalMutator` is replaced with a mock for `@/infrastructure/http`. The spec inspects its calls to see what the form sent.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` runs at import time to register the modules.
- `tests/support/unit/fixtures-locales.ts`: provides `aLanguage()` for the locales response.
- `src/modules/products/tests/product-fixtures.ts`: provides `aProduct()` for the mocked POST response.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` parses the mocked `GET /locales` and `POST /products` responses, keyed by method and path.

## Notes
- The mock matches the method as uppercase `'POST'`, because the generated client sends methods in uppercase.
- `submitCreate` flushes promises several times before and after interaction. The form needs that time to settle after mount and after submit.
- The spec imports the support files with relative paths and explicit `.ts` extensions. App code is imported through the `@/` alias.
