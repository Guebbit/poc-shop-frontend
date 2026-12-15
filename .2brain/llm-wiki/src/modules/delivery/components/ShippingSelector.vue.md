---
source: src/modules/delivery/components/ShippingSelector.vue
source_sha256: 5017acc3fc814a9bb3753fe2df292b4af1cc11e1e913f472171616ab5dca365e
context_sha256: 07849c540e529c93be5ecb25ab9e46a9c5d3c73a29c9606e854ee9a83e614eca
generated_at: 2026-12-14T11:09:52.888420+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/components/ShippingSelector.vue

## Purpose
A Vue single-file component that renders the cart's shipping choice as a radio group, one radio per already-priced option supplied by the cart. It also exposes whether the selected method needs an address and the deployment's ship-to country list to its parent through `defineModel` bindings. It exists so the cart can read these facts without importing the delivery store directly.

## Key elements
- **Component name block**: a plain `<script>` block exporting `name: 'ShippingSelector'`, for devtools and `<KeepAlive>`. `<script setup>` cannot declare a name itself.
- **Props**:
  - `options: CartShippingOption[]`: the cart's `shipping.options`, every method that currently fits the basket, already priced.
  - `currency: string`: used to format each price.
- **Models**:
  - `methodId` (default model, `string | undefined`): the chosen method. Selecting nothing is allowed, and the checkout sends no method for `undefined`.
  - `requiresAddress` (`boolean | undefined`): whether the chosen method needs a shipping address. It is `undefined` while nothing is selected.
  - `shipToCountries` (`string[]`, default `[]`): the ship-to list mirrored out of the store.
- **`onMounted`**: calls `deliveryStore.fetchMethods()` and routes failures to `useAmbientError()`, which toasts them.
- **`freeAboveOf(id)`**: looks up the method's `freeAbove` in the store's unfiltered `methods` catalogue.
- **Watch on `[methodId, () => options]`** (immediate): sets `requiresAddress` from the matching entry in `options`.
- **Watch on the store's `shipToCountries`** (immediate): copies the list into the `shipToCountries` model.
- **Template**: a `v-radio-group` labelled by the `<h3>` (id from `useId()`). Each radio shows the i18n method name (`shipping-selector.method-<id>`) and the price via `formatCurrency`. A "free earned" note (`shipping-selector.free-earned`) appears when the method has a `freeAbove` and its price compares equal to `'0'` via `compareDecimals`.

## Relationships
- `src/modules/delivery/store.ts`: supplies `useDeliveryStore`, from which the component reads `methods` and `shipToCountries` through `storeToRefs` and calls `fetchMethods()`.
- `src/modules/delivery/index.ts`: no interaction is visible in this file.
- `src/modules/delivery/tests/shipping-selector.spec.ts`: presumably the spec for this component. The file exposes `data-test` hooks (`shipping-selector`, `shipping-method-<id>`, `shipping-price`).
- Per the code comments, the parent component (which binds the models and passes `options` and `currency`) lives outside this module and does not import the delivery store directly.
- Other imports come from outside the module: `formatCurrency`, `compareDecimals`, `useAmbientError`, and the `CartShippingOption` type from `@types`.

## Notes
- Prices are never computed here. They come from `options`, which the server computed against the basket.
- The store catalogue is used only for display lookups (`freeAbove`) and for the ship-to list, which `options` does not carry.
- `requiresAddress` is derived from `options`, not the store. If the chosen method drops out of `options`, `requiresAddress` becomes `undefined`. `methodId` is not cleared by this component.
- A method whose price is 0 and has no `freeAbove`, such as `pickup`, does not show the "free earned" note.
- The radios render from `options` immediately. The store fetch only affects the ship-to list and the free-above note.
