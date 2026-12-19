---
source: src/modules/products/tests/product-create-extras.spec.ts
generated_at: 2026-12-19T11:40:00.033069+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-create-extras.spec.ts

## Purpose
Vitest spec that checks the `product-create-extras` slot on the `ProductCreate` form. Other modules, such as `inventory` with its opening stock, contribute components to this slot. Each component gets a `registerAfterCreate` function for registering a step. The test verifies that every registered step runs with the new product's id after the product is created, and that the create request body carries nothing from those modules.

## Key elements
- **`router`**: a memory-history router. It mounts the real module routes, from `collectModuleRoutes(enabledModules)`, under `/:locale`.
- **`LOCALES_RESPONSE`**: the `GET /locales` stub. It holds one active language, `en`, which is also the default and fallback.
- **`beforeEach`**: does the following:
  - creates a fresh Pinia;
  - resets the mocked `orvalMutator`;
  - answers `/locales` and `POST` calls with fixtures, and everything else with `undefined`;
  - loads the `en` locale;
  - navigates to `/en/products/new`.
- **`renderExtra`**: renders `<span data-test="extra">`, so the test can tell the contribution was mounted.
- **The single test**: defines an `Extra` component that calls `props.registerAfterCreate(record)` once in `setup`. It mounts `ProductCreate` with `SLOTS_KEY` provided as `{ 'product-create-extras': [Extra] }`. It then fills the title field, submits the form, and asserts three things:
  - the extra element is rendered;
  - `steps` equals `['p2']`;
  - the last `POST` payload has no `onHand` property.

## Relationships
- `src/modules/products/views/ProductCreate.vue`: the component under test.
- `src/modules/products/tests/product-fixtures.ts`: `aProduct(...)` builds the product returned by the mocked `POST /products` (`id: 'p2'`).
- `tests/support/unit/fixtures-locales.ts`: `aLanguage()` supplies the locale fixture.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture(method, url, body)` shapes the mocked responses for `/locales` and `POST /products`.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time, before the mock and router are set up.

## Notes
- `@/infrastructure/http` is replaced with `vi.mock` so that only `orvalMutator` exists, as a `vi.fn()`. Any other export from that module is therefore absent in this test.
- The test uses chained `flushPromises` calls to wait for async rendering and submission.
- The test component disables the `vue/no-setup-props-reactivity-loss` lint rule on purpose. It registers its step once at setup.
- `SLOTS_KEY` (from `@/kernel/slots.ts`) is provided directly to the mount, so the slot contents are injected by the test rather than collected from real modules.
