---
source: src/modules/products/tests/product-edit-no-withdrawal.spec.ts
source_sha256: 8a761f07823e3c8bb01be6355a35dd0d98df520777c26689b99eda0e2059fe65
context_sha256: 92684128e10dc7bb96c4ed854696ab26fc9baea8f876178473953b93940a8fe6
generated_at: 2026-12-14T12:26:37.365874+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-edit-no-withdrawal.spec.ts

## Purpose
Vitest spec proving that the product edit form (`ProductEdit.vue`) round-trips the `noWithdrawal` flag (EU Art. 16). The flag is hydrated from the admin record and sent on every PATCH. The sent body is validated against the API contract's own body schema, so drift in what the form sends fails here.

## Key elements
- **`router`**: a memory-history router that mounts the real module routes under `/:locale`, built with `collectModuleRoutes(enabledModules)`.
- **`LOCALES_RESPONSE`**: a `GET /locales` answer with one active language, `en`, which is also the fallback.
- **`deferred<T>()`**: returns a promise plus its `resolve`. It lets the spec land the admin record strictly after the locales response, because otherwise the tab bar never opens.
- **`echo(body)`**: builds an `aProduct` fixture (`p1`, "Widget", 9.99 EUR) merged with overrides. It serves as the PATCH echo and as the admin record.
- **`lastPatch()`**: returns the config of the last mocked `orvalMutator` call whose method is `PATCH`. It throws if none was sent.
- **`mountHydrated(adminRecord)`**: mocks `orvalMutator` per endpoint and mounts `ProductEdit` with `id: 'p1'`, using the router, vuetify and i18n plugins. It resolves locales, flushes, resolves the admin record, flushes, then returns the wrapper.
- **Tests** (`describe('ProductEdit — noWithdrawal round-trip')`):
  - With `noWithdrawal: true` on the admin record, the `[data-test=product-no-withdrawal-field]` field exists. After submit, the PATCH body validates against `schemas.UpdateProductByIdBody` and contains `noWithdrawal: true`.
  - For an ordinary product, the PATCH body has `noWithdrawal === false`. The flag is never omitted.

## Relationships
- **`src/infrastructure/http/index.ts`**: the module is mocked so that `orvalMutator` becomes a mock function. All HTTP behaviour (`/locales`, `GET /products/p1`, `PATCH`) is simulated through it.
- **`src/modules/products/views/ProductEdit.vue`**: the component under test.
- **`src/modules/products/tests/product-fixtures.ts`**: provides `aProduct`, used to build admin and echo records.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at import time to wire the modules into the core.
- **`tests/support/unit/fixtures-locales.ts`**: provides `aLanguage()` for the locales response.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` validates the mocked responses against the contract. `contractRequest` validates the outgoing PATCH body against a schema.

## Notes
- The mounting and sequencing mirror `product-edit-tax-class.spec.ts`. `deferred` is the same helper used in `product-edit-locale-race.spec.ts`.
- `lastPatch` matches the uppercase `'PATCH'` method string that the generated client sends. It does not match case-insensitively the way `parseOrvalFixture` does.
- The form is expected to always send PATCH, never PUT.
- `beforeEach` resets the Pinia store and the `orvalMutator` mock, loads the `en` locale, and navigates to `/en/products/p1/edit`.
- Any request that is neither `/locales`, `GET /products/p1` nor `PATCH` resolves to `undefined`.
