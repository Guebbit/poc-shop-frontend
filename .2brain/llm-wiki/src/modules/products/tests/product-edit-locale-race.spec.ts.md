---
source: src/modules/products/tests/product-edit-locale-race.spec.ts
source_sha256: b385dd16afef111c453788f3fba1963160f340ac9b3d618303c4c87190fb150f
context_sha256: 88db493f19bf1fa9402a0103d11760cac0ec0c27f21d9299de7a89892d00c192
generated_at: 2026-12-14T12:26:15.368958+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-edit-locale-race.spec.ts

## Purpose
A regression spec for a fetch-ordering race in `ProductEdit.vue`. The page's own `GET /locales` request can answer before `GET /products/{id}`. Before the fix, the tab bar opened the fallback tab as soon as the fallback tag was known. The template then read `form.translations[tag]!.title` while `form.translations` was still empty, and that threw during Vue's re-render. The spec drives both endpoints by hand so it controls which one answers first. It also installs an error handler so the render error can be observed.

## Key elements
- **`wireModulesIntoCore()`**: called at module load to wire the modules into the core.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a `vi.fn()`. Each test supplies its own implementation.
- **`router`**: a real `vue-router` instance on memory history. It mounts `collectModuleRoutes(enabledModules)` under `/:locale`. No guards are attached, so the admin-only edit route needs no signed-in session.
- **`LOCALES_RESPONSE`**: a `GET /locales` payload with one active locale, `en`, which is both the default and the fallback.
- **`ADMIN_RESPONSE`**: an `aProduct(...)` payload for `p1` with `translations: {}`.
- **`deferred<T>()`**: returns a `{ promise, resolve }` pair so the test resolves each endpoint on its own schedule.
- **`beforeEach`**: sets a fresh active Pinia, loads the `en` locale, and navigates to `/en/products/p1/edit`.
- **The single test** ("opens no tab while the admin record is still in flight, then opens once it arrives"):
  - The `orvalMutator` mock returns the deferred promise for `/locales` and for `GET /products/p1`, and `undefined` for any other call.
  - It mounts `ProductEdit` with `id: 'p1'` and the router, vuetify and i18n plugins. It sets `global.config.errorHandler` to collect render errors.
  - It resolves `/locales` first, then asserts there are no render errors, no `translation-tab-en` and no `translation-title-field`.
  - It then resolves the admin record and asserts there are still no render errors. It also asserts the `en` tab exists and its title input holds `Widget`.

## Relationships
- **`src/modules/products/views/ProductEdit.vue`**: the component under test.
- **`src/modules/products/tests/product-fixtures.ts`**: supplies `aProduct` for the admin response.
- **`tests/support/unit/fixtures-locales.ts`**: supplies `aLanguage` for the locales payload.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture(method, url, body)` shapes both payloads before they are resolved.
- **`tests/support/unit/wire-modules.ts`**: supplies `wireModulesIntoCore`.
- **Other imports**: `@/infrastructure/http`, `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` and `@/modules`.

## Notes
- `@vue/test-utils` does not surface a render error thrown inside Vue's reactivity flush as a rejected promise. The `errorHandler` is the only way the bug shows up, so the `renderErrors` length assertions are what catch it.
- The ordering is enforced by resolving `locales` before `admin`. Both deferred promises start unresolved, and `flushPromises()` runs between the two steps.
- The header comment says the file mirrors the real-router mount of `product-view.spec.ts` and the `orvalMutator` mock of `src/modules/products/tests/store.spec.ts`.
