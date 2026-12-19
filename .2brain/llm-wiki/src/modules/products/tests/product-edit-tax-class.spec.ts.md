---
source: src/modules/products/tests/product-edit-tax-class.spec.ts
source_sha256: 51e0c10f625a9e8c035a74b6d35881abebd61a1bced2066ada1bffae073eba23
context_sha256: 92684128e10dc7bb96c4ed854696ab26fc9baea8f876178473953b93940a8fe6
generated_at: 2026-12-19T11:40:28.990808+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-edit-tax-class.spec.ts

## Purpose
A Vitest spec verifying that the `ProductEdit` form round-trips `taxClass` like any other editable field. It checks that the value hydrates from the admin record, that the "shop default" case is sent as an explicit `null` (not an omitted key) in the PATCH body, and that a product's tax class is resent unchanged on submit. Its mounting and locales-then-admin resolution order mirror `product-edit-locale-race.spec.ts`.

## Key elements
- `router`: memory-history router with `/:locale` children built from `collectModuleRoutes(enabledModules)`, so the real module routes are used.
- `LOCALES_RESPONSE`: `GET /locales` answer with one active language (`aLanguage()`), default and fallback `en`.
- `deferred<T>()`: creates a promise the test resolves manually, so the locales and admin responses can be ordered.
- `echo(body)`: builds a valid product (via `aProduct`) with `body` merged over it. It is used for the admin record and the PATCH echo.
- `lastPatch()`: returns the config of the last `orvalMutator` call with `method === 'PATCH'`, and throws if there is none.
- `mountHydrated(adminTaxClass)`: mounts `ProductEdit` for `p1`. It mocks `orvalMutator` per URL and method, resolves locales and flushes, then resolves the admin record and flushes. It returns the wrapper.
- `beforeEach`: sets a fresh Pinia, resets the `orvalMutator` mock, loads the `en` locale, and navigates to `/en/products/p1/edit`.
- Tests in `describe('ProductEdit — taxClass round-trip')`:
  - `it.each` over `reduced`, `second_reduced`, `super_reduced` and `zero`. Each hydrates the class, submits the form, and expects `data.taxClass` in the PATCH to equal it.
  - A product with no class. It expects the `[data-test=product-tax-class-field]` element to exist, and expects the submitted PATCH `taxClass` to be `null`.

## Relationships
- `src/modules/products/views/ProductEdit.vue`: the component under test.
- `src/infrastructure/http/index.ts`: its `orvalMutator` export is replaced with a mock function, so all HTTP behavior and assertions go through it.
- `src/modules/products/tests/product-fixtures.ts`: supplies `aProduct` for the admin record and PATCH echo.
- `tests/support/unit/fixtures-locales.ts`: supplies `aLanguage` for the locales response.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates the mocked GET and PATCH payloads against the Orval schema.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time, before the mock and router setup.
- Also uses `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` and `@/modules`, which are outside the listed neighbors.

## Notes
- The admin record must resolve strictly after the locales response. Otherwise the tab bar never opens, so the two promises are deferred and flushed in sequence.
- Only `translations` gets a merge exception in this PATCH. That is why `taxClass` must appear as `null` rather than be omitted.
- The form always sends PATCH, never PUT. `lastPatch()` matches the uppercase `'PATCH'` that the generated client sends, whereas `parseOrvalFixture` looks the method up case-insensitively.
- The spec imports the `tests/support/unit` helpers through relative paths with `.ts` extensions.
