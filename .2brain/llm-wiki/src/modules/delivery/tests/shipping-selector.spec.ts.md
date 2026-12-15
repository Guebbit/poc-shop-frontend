---
source: src/modules/delivery/tests/shipping-selector.spec.ts
source_sha256: 3820aa20b500a7aeb1935e2e28423d7da0d541634c92ce89b726877f73c518f4
context_sha256: 8e6dc31f18331f6602e85693d8fa094a45c6822d1415178332a5891ac93dc618
generated_at: 2026-12-14T11:13:22.276830+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/tests/shipping-selector.spec.ts

## Purpose
Vitest spec for the `ShippingSelector.vue` component, the cart's shipping-method picker. It covers only the component's own logic. That means it renders one radio per already-priced `options` entry, and it still fetches the shared methods list once on mount. The fetch itself is tested in `src/modules/delivery/tests/store.spec.ts`.

## Key elements
- `OPTIONS`: two priced fixtures, `standard` (5.00, requires address) and `pickup` (0.00, no address). They match the shape of the cart's `shipping.options`.
- `mountSelector(options?)`: sets up the delivery store and mocks `fetchMethods` to resolve `[]`. It mounts the component with `options` and `currency: 'EUR'`, using the Vuetify and i18n plugins, and returns `{ store, wrapper }`. It never passes `itemsTotal`.
- `beforeEach`: creates and activates a fresh Pinia and loads the `en` locale.
- Tests:
  - Calls `fetchMethods()` exactly once on mount.
  - Still fetches on mount when the store's methods list is already populated, so the component doesn't trust a list another page fetched.
  - Renders a `[data-test=shipping-method-<id>]` radio for each option, with the price formatted by `formatCurrency`.
  - Renders only the options passed in, not the store's wider catalogue.
  - Shows the `shipping-selector.free-earned` hint only for a method whose store entry has a `freeAbove` threshold and whose price is now `0.00`. An always-free method like `pickup` doesn't get the hint.

## Relationships
- `src/modules/delivery/components/ShippingSelector.vue`: the component under test. It's mounted with `options` and `currency` props.
- `src/modules/delivery/store.ts`: `useDeliveryStore` supplies the `methods` list and `fetchMethods`. The tests spy on `fetchMethods` and set the store's `methods` directly.
- Other imports (not graph neighbors): `i18n`/`loadLocale` from `@/i18n`, `formatCurrency` from the shared formatters utility, and the `@/ui/vuetify` plugin.

## Notes
- Prices in `options` are rendered as given and never re-derived in the component.
- The free-earned hint can't come from `options` alone, because they carry no `freeAbove`. The component has to cross-reference the store's unfiltered `methods` list to tell a crossed threshold from a method that is always free.
