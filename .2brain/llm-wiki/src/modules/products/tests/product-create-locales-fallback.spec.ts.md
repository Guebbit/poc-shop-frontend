---
source: src/modules/products/tests/product-create-locales-fallback.spec.ts
source_sha256: fb06a58bfedbc2ff44aba44ee9e96b05cf206a2354d51525c3761a3bf5bf195b
context_sha256: c41fb6bdbfdeb4157f861588d1dd97506c454b626c63d40fc923e0935683d062
generated_at: 2026-12-14T12:25:31.566580+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-create-locales-fallback.spec.ts

## Purpose
A Vitest spec that mounts the real `ProductCreate` form with `GET /locales` failing. It checks that the form still renders on a single fallback-language tab. The alternative is the skeleton loader, which shows while `openTags.length === 0`. The failure case is the paired backend's `locales` module being uninstalled, or the backend being unreachable.

## Key elements
- `wireModulesIntoCore()`: called at import time, before the rest of the setup. It wires the modules into the core.
- `vi.mock('@/infrastructure/http', ...)`: replaces `orvalMutator` with a `vi.fn()`.
- `router`: a memory-history router. It has one route, `/:locale`, which renders `RouterView`. Its children come from `collectModuleRoutes(enabledModules)`, so they are the real module routes.
- `beforeEach`:
  - Creates and activates a fresh Pinia.
  - Resets the `orvalMutator` mock. The mock rejects with `Error('404')` when `url === '/locales'` and resolves `{}` for every other request.
  - Loads the `en` locale with `loadLocale('en')`, then pushes `/en/products/new` and waits for `router.isReady()`.
- `mountCreate()`: mounts `ProductCreate` with the router, Vuetify and i18n plugins.
- Test `renders the form on the fallback tab rather than the skeleton`: mounts the form and calls `flushPromises()`. It then asserts that `.v-skeleton-loader` is absent and that `[data-test=translation-tab-en]` is present.

## Relationships
- `src/modules/products/views/ProductCreate.vue`: the component under test. It is mounted unmodified, and only its HTTP layer is mocked.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`. The spec imports it by relative path with a `.ts` extension.
- The spec also uses `@/infrastructure/http`, `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` and `@/modules` (`enabledModules`). Everything except the HTTP layer is real.

## Notes
- Every request other than `/locales` resolves to `{}`, so the test covers only the locales failure.
- The fallback tab is `en`, which matches the locale loaded and routed in `beforeEach`.
