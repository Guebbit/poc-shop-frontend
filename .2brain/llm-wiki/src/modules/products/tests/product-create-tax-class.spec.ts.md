---
source: src/modules/products/tests/product-create-tax-class.spec.ts
source_sha256: 9fe4401ce834040fdb6272d1cd06650aa349cfbb00f17d639e7ac2c88976edcd
context_sha256: 163f5ecc4a5d82844d305d0bf05a3f26536c9d8fc45e7c8dc4e434848f71171b
generated_at: 2026-12-19T11:40:13.685667+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-create-tax-class.spec.ts

## Purpose
A Vitest spec for the `ProductCreate` form's tax-class behavior. It checks three things. Leaving `taxClass` untouched sends `undefined` instead of the explicit `null` the edit form sends, and the field is visible. The select offers the expected choices. The create request carries an `Idempotency-Key` header so a retry can't create a second product.

## Key elements
- `router`: a memory-history router mounted under `/:locale`, using the real module routes from `collectModuleRoutes(enabledModules)`.
- `LOCALES_RESPONSE`: the canned `GET /locales` answer, with one active language, `en`, which is also the fallback.
- `lastPost()`: returns the most recent mocked `orvalMutator` call whose `method` is `'POST'`. It throws if none was sent.
- `beforeEach`: sets up a fresh Pinia and resets the `orvalMutator` mock. The mock answers `/locales` and `POST` (as a `/products` fixture) with schema-parsed fixtures and returns `undefined` for anything else. It then loads the `en` locale and navigates to `/en/products/new`.
- `mountCreate()`: mounts `ProductCreate` with the real router, Vuetify and i18n.
- Test groups:
  - `ProductCreate — taxClass`: asserts `[data-test=product-tax-class-field]` exists. It fills in the title, submits the form, and expects `lastPost().data.taxClass` to be `undefined`.
  - `ProductCreate — the tax class choices`: finds the `VSelect` with `data-test=product-tax-class-field` and expects its item values to be `[undefined, 'reduced', 'second_reduced', 'super_reduced', 'zero']`.
  - `ProductCreate — idempotency key`: submits the form and expects the POST's second argument (`post?.[1]?.headers`) to have an `Idempotency-Key` property.

## Relationships
- `src/modules/products/views/ProductCreate.vue`: the component under test.
- `src/infrastructure/http/index.ts`: its `orvalMutator` export is mocked out, so the tests inspect the config and options of every request.
- `src/modules/products/tests/product-fixtures.ts`: `aProduct` builds the product returned by the mocked POST.
- `tests/support/unit/fixtures-locales.ts`: `aLanguage` builds the locales fixture.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` checks the mocked `GET /locales` and `POST /products` responses against the generated schema.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time, before the mock and router are set up.

## Notes
- `taxClass` is asserted to be present-but-`undefined`, like other unset optional fields such as `weight` and `categories`. JSON serialization is what drops the key on the wire.
- The tests chain several `flushPromises()` calls to let async rendering and locale loading settle.
- The tests use promise chains and return them, not `async`/`await`.
- The "standard" class is deliberately missing from the choices. The first option is the shop default, whose value is `undefined`.
