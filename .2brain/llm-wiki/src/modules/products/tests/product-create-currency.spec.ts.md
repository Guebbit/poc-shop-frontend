---
source: src/modules/products/tests/product-create-currency.spec.ts
source_sha256: f8d63e82b82043b217f27f40d68b76c369163c5504153a27d086aa715c359941
context_sha256: 163f5ecc4a5d82844d305d0bf05a3f26536c9d8fc45e7c8dc4e434848f71171b
generated_at: 2026-12-14T12:25:11.439064+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-create-currency.spec.ts

## Purpose
Vitest spec for the `ProductCreate` form. It checks that the price is sent at the shop's own number of decimal places (`GET /shop` `minorUnits`), because a create form has no product to read `currency` from. A JPY shop has 0 places and a KWD shop has 3. The file's header comment calls this rule "D11".

## Key elements
- **`wireModulesIntoCore()`**: called at import time, before the mocks and router are set up.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a `vi.fn()`.
- **`router`**: a memory-history router. It mounts `collectModuleRoutes(enabledModules)` as children of `/:locale`, so the real module routes are used.
- **`shopCurrencyCode` / `shopMinorUnits`**: mutable per-case values for the `GET /shop` answer. `beforeEach` resets them to `EUR` and `2`.
- **`beforeEach`**:
  - Resets the shop and creates a fresh Pinia.
  - Resets the `orvalMutator` mock and gives it an implementation:
    - `/locales` returns `LOCALES_RESPONSE`.
    - `/shop` returns `aShop({ currency, minorUnits })`.
    - Any `POST` returns `aProduct({ id: 'p2', title: 'New', price: '1.00' })`.
    - Everything else resolves to `undefined`.
  - Every mocked response goes through `parseOrvalFixture`.
  - Loads the `en` locale and navigates to `/en/products/new`.
- **`mountCreate()`**: mounts `ProductCreate` with the router, Vuetify and i18n plugins.
- **`lastPost()`**: returns the config of the last `POST` made through `orvalMutator`. It throws if there was none.
- **Tests**:
  - A table-driven `it.each` over `[currency, places, typed, sent]`: EUR 12.5→`12.50`, EUR 12→`12.00`, JPY 1000→`1000`, KWD 1.5→`1.500`. Each case types the price and a title, submits the form, and asserts `lastPost().data.price`.
  - A test that the price field text contains `JPY` when the shop currency is JPY.

## Relationships
- **`src/modules/products/views/ProductCreate.vue`**: the component under test. It is driven through `[data-test=product-price-field]`, `[data-test=translation-title-field]` and the `form` submit.
- **`src/infrastructure/http/index.ts`**: its `orvalMutator` export is mocked, so no network calls are made and requests can be inspected.
- **`src/modules/products/tests/product-fixtures.ts`**: provides `aProduct` for the mocked `POST /products` response.
- **`tests/support/unit/fixtures-locales.ts`**: provides `aLanguage` for the `/locales` response.
- **`tests/support/unit/orval-fixture-schema.ts`**: provides `parseOrvalFixture`, which is applied to every mocked response.
- **`tests/support/unit/wire-modules.ts`**: provides `wireModulesIntoCore`.
- **Other imports** (not in the graph list above): `resetShop` and `aShop` from the shop module's tests, plus `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` and `@/modules`.

## Notes
- The tests chain `flushPromises` three times before interacting. This presumably lets the locale and shop fetches settle before the form is used.
- `lastPost` uses `findLast` and expects an uppercase `'POST'` method, as sent by the generated client.
- The mock is matched on `config.url` (`/locales`, `/shop`) and `config.method`, so a new endpoint used by the form would fall through to `undefined`.
