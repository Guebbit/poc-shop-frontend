---
source: src/modules/products/tests/product-edit-tax-class.spec.ts
source_sha256: 501db84bc1445f1d3e4b39f960b802d79ff572e421043467c50edb02ea61cb47
context_sha256: 92684128e10dc7bb96c4ed854696ab26fc9baea8f876178473953b93940a8fe6
generated_at: 2026-12-14T12:27:44.456077+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-edit-tax-class.spec.ts

## Purpose
Vitest spec that verifies the product edit form (`ProductEdit.vue`) round-trips `taxClass` like any other editable field. It checks that a rated class is hydrated and resent unchanged. It also checks that a product with no class is shown as an explicit shop-default and sent as `null` on the PATCH, not as an omitted key. The module doc notes that only `translations` gets a merge exception on this PATCH.

## Key elements
- `wireModulesIntoCore()`: called at import time to wire the modules into the core.
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator` with a `vi.fn()` so every request is stubbed.
- `router`: a memory-history router with a `/:locale` parent (`RouterView`) and the real module routes from `collectModuleRoutes(enabledModules)`.
- `LOCALES_RESPONSE`: the `GET /locales` answer, with one active language (`aLanguage()`), `default: 'en'` and `fallback: 'en'`.
- `deferred<T>()`: returns a promise plus its `resolve`, so the spec controls when each endpoint answers.
- `echo(body)`: builds the admin record from `aProduct` (id `p1`, title "Widget", price 9.99 EUR, empty translations) and merges `body` over it. It is used for the GET response and the PATCH echo.
- `lastPatch()`: returns the config of the most recent `PATCH` call to `orvalMutator`, and throws if none was sent.
- `beforeEach`: sets a fresh Pinia, resets the mock, loads the `en` locale, then navigates to `/en/products/p1/edit`.
- `mountHydrated(adminTaxClass)`: mounts `ProductEdit` with `id: 'p1'` and the router, Vuetify and i18n plugins.
  - It resolves `/locales` first and flushes, then resolves `GET /products/p1` with the given `taxClass` fields and flushes again.
  - Any PATCH gets a fixture echo, and all other requests resolve `undefined`.
- Tests in `describe('ProductEdit — taxClass round-trip')`:
  - A product with `taxClass: 'reduced'` is submitted and the PATCH has `taxClass === 'reduced'`.
  - A product with no `taxClass` shows `[data-test=product-tax-class-field]`, and the submitted PATCH has `taxClass === null`.

## Relationships
- `src/modules/products/views/ProductEdit.vue`: the component under test, mounted and submitted through its `form`.
- `src/infrastructure/http/index.ts`: its `orvalMutator` is mocked, and the spec reads the PATCH body from its calls.
- `src/modules/products/tests/product-fixtures.ts`: supplies `aProduct` for the admin record.
- `tests/support/unit/fixtures-locales.ts`: supplies `aLanguage`.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates the locales, admin GET and PATCH echo payloads against the generated schema.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.

## Notes
- The mounting and the locales-then-admin ordering mirror a sibling spec, `product-edit-locale-race.spec.ts`, and `deferred` is the same helper.
- The admin record must resolve strictly after the locales response, or the tab bar never opens. This is why the two promises are deferred and flushed separately.
- The form always sends PATCH, never PUT. `lastPatch` matches the uppercase `'PATCH'` method used by the generated client, unlike `parseOrvalFixture`'s case-insensitive lookup.
- The null test passes `{}` to `mountHydrated`, so the key is absent from the admin record. That is how it represents "no class".
- The spec's header mentions that a change to a rate should also work. The two tests present do not cover editing the value.
