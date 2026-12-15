---
source: src/modules/products/tests/product-create-extras.spec.ts
generated_at: 2026-12-14T12:25:25.614627+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-create-extras.spec.ts

## Purpose
A Vitest spec verifying the contract of the `product-create-extras` slot on the `ProductCreate` view. Other modules (for example `inventory`'s opening stock) contribute components through this slot. Each component receives a `registerAfterCreate` function, and the form runs every registered step with the new product's id once the product exists. The create request body must carry nothing from those contributions.

## Key elements
- `wireModulesIntoCore()`: called at import time to wire the modules into the core before anything else runs.
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator` with a mock function.
- `router`: a memory-history router with a `/:locale` parent route (`RouterView`) whose children come from `collectModuleRoutes(enabledModules)`, so it uses the real module routes.
- `LOCALES_RESPONSE`: a canned `GET /locales` answer with one language, `en`, which is both the default and the fallback.
- `beforeEach`: does the following.
  - Sets up a fresh Pinia.
  - Resets the `orvalMutator` mock.
  - Makes the mock answer `/locales` with a parsed fixture.
  - Makes the mock answer any `POST` with a parsed `/products` fixture (`aProduct({ id: 'p2', title: 'New', price: '1.00' })`).
  - Makes the mock return `undefined` for anything else.
  - Loads the `en` locale and navigates to `/en/products/new`.
- `renderExtra`: a render function that outputs `<span data-test="extra">`, so the test can tell the contribution mounted.
- The single test, "runs every registered step with the new product id, after the create, and sends no stock":
  - Defines an `Extra` component that calls its `registerAfterCreate` prop once in `setup`, registering a step that records the product id.
  - Mounts `ProductCreate` with the router, Vuetify and i18n plugins. It provides `SLOTS_KEY` as `{ 'product-create-extras': [Extra] }`.
  - Fills `translation-title-field` with `New` and submits the form.
  - Asserts that the extra rendered, that `steps` equals `['p2']`, and that the last `POST` payload has no `onHand` property.

## Relationships
- `src/modules/products/views/ProductCreate.vue`: the component under test.
- `src/modules/products/tests/product-fixtures.ts`: supplies `aProduct` for the mocked create response.
- `tests/support/unit/fixtures-locales.ts`: supplies `aLanguage` for the locales response.
- `tests/support/unit/orval-fixture-schema.ts`: supplies `parseOrvalFixture`, which parses the mocked `GET /locales` and `POST /products` responses against the API schema by method and path.
- `tests/support/unit/wire-modules.ts`: supplies `wireModulesIntoCore`.
- Outside the neighbor list, it also uses `SLOTS_KEY` from `@/kernel/slots.ts`, plus `@/kernel/registry`, `@/modules` (`enabledModules`), `@/i18n` and `@/ui/vuetify`.

## Notes
- The slot contributions are injected by providing `SLOTS_KEY`. The test does not load the real `inventory` module component.
- The `vue/no-setup-props-reactivity-loss` ESLint rule is disabled on one line in the stand-in component, because it registers its step only once, at setup.
- The test calls `flushPromises` several times in a row to let the async locale and router work settle before and after the submit.
