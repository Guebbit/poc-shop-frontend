---
source: src/modules/products/tests/product-create-tax-class.spec.ts
source_sha256: b7f9fdca802021228bc84f138ce71434f1f842c6425cd60b0487a92212db1b9d
context_sha256: 163f5ecc4a5d82844d305d0bf05a3f26536c9d8fc45e7c8dc4e434848f71171b
generated_at: 2026-12-14T12:25:59.716773+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-create-tax-class.spec.ts

## Purpose
Vitest spec for the product create form (`ProductCreate.vue`). It checks two things. First, leaving `taxClass` at the shop default must omit the value from the create payload, unlike the edit form's explicit `null`, and the tax-class field must be visible. Second, the create request is sent with an `Idempotency-Key` header, so a retry cannot create a second product.

## Key elements
- `router`: a memory-history router with a `/:locale` parent route (`RouterView`). Its children come from `collectModuleRoutes(enabledModules)`, so the real module routes are used.
- `LOCALES_RESPONSE`: the canned `GET /locales` answer. It has one language from `aLanguage()`, with `en` as both default and fallback.
- `lastPost()`: returns the config of the most recent `orvalMutator` call whose `method` is `'POST'`. It throws if no POST was sent.
- `beforeEach`: resets the pinia store and the `orvalMutator` mock, loads the `en` locale, and navigates to `/en/products/new`. The mock answers:
  - `/locales` with a parsed `GET /locales` fixture;
  - any POST with a parsed `POST /products` fixture built from `aProduct({ id: 'p2', title: 'New', price: '1.00' })`;
  - anything else with `undefined`.
- `mountCreate()`: mounts `ProductCreate` with the router, Vuetify and i18n plugins.
- Test `ProductCreate — taxClass`:
  - Asserts that `[data-test=product-tax-class-field]` exists.
  - Types "New" into the title field and submits the form.
  - Asserts that `lastPost().data.taxClass` is `undefined`.
- Test `ProductCreate — idempotency key`: submits the form the same way and asserts that the POST's second argument (`post?.[1]?.headers`) has an `Idempotency-Key` property.

## Relationships
- `src/infrastructure/http/index.ts`: the spec replaces this module's `orvalMutator` export with a mock. All HTTP traffic is intercepted and inspected through that mock.
- `src/modules/products/views/ProductCreate.vue`: the component under test.
- `src/modules/products/tests/product-fixtures.ts`: supplies `aProduct` for the mocked POST response.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time, before the mock and router are set up.
- `tests/support/unit/fixtures-locales.ts`: supplies `aLanguage` for the locales response.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture(method, path, data)` parses the mocked responses for `GET /locales` and `POST /products`.

## Notes
- The test asserts `taxClass` is present-but-`undefined` in the payload object. A comment in the file says JSON serialization is what drops the key on the wire.
- Tests chain `flushPromises` and promises with `.then` instead of using `async/await`.
- The generated client sends methods in uppercase, so the POST lookup matches `'POST'`.
