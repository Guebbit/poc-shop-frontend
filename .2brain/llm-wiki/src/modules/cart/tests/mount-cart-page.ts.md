---
source: src/modules/cart/tests/mount-cart-page.ts
source_sha256: be463f593549caa10331b44fb6d03b4d1e9a54e7c23db2f7729c9ee789e383a3
context_sha256: 4d77366a4b8ff3f376a293cbd2d09df2b0fee6559b344abe4b9afaa334879ff0
generated_at: 2026-12-14T11:04:26.137723+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/mount-cart-page.ts

## Purpose
Test helper that mounts the real `SignedInCart` page over the real cart store, with only the network (`@api`) controlled by the test. It exists for specs that need to exercise how the store and page interact when responses cross. The page's own spec (`cart-view.spec.ts`) stubs store methods instead, which suits refusal rendering but not these interactions.

## Key elements
- `router` — a memory-history vue-router built from `collectModuleRoutes(enabledModules)` under `/:locale`, so post-checkout navigation resolves as in the app.
- `AddressPickerStub` — stands in for both address pickers. It emits `addr-1` for shipping. For billing it emits `undefined` when `sameAsShipping` is true and `billing-1` otherwise. It re-emits immediately and whenever `sameAsShipping` changes. Its `data-test` is `address-picker` or `billing-address-picker`, depending on `purpose`.
- `ShippingSelectorStub` (not exported) — renders the page's `v-model` as `data-selected` on `[data-test=shipping-selector-stub]`.
- `MountedCartPage` — the interface returned to specs: `wrapper`, `cart` (the real store), `selectedShipping()`, and `pickShipping(id, requiresAddress)`.
- `mountCartPage(held?)` — does the following:
  - Optionally preloads `cart.cart` with `held`.
  - Stubs product reads to `[]` via `spyOnProductReads()`.
  - Stubs `useAccountProfileStore().fetchProfile`.
  - Mounts `SignedInCart` with the router, Vuetify and i18n plugins.
  - Stubs `ShippingSelector`, `AddressPicker` and `PaymentMethodSelector`.
  - Returns a promise that resolves after `flushPromises()`.
- `pickShipping` — emits `update:modelValue` and `update:requiresAddress` on the stub, then awaits a render tick and `flushPromises`.

## Relationships
- Mounts `src/modules/cart/components/SignedInCart.vue` and uses `useCartStore` from `src/modules/cart/store.ts`. The store is real, and the page's own `fetchCart` runs on mount.
- Imported by the cart specs: `cart-first-read-skeleton`, `cart-line-price`, `cart-line-warning`, `cart-view-double-submit`, `cart-view-interleavings`, `cart-view-shipping-radio`, `cart-view-stale-refusal` and `cart-view`.
- Uses `emitOn` and `nextRenderTick` from `tests/support/unit/mounted-vm.ts`.
- Also depends on `spyOnProductReads` from the products tests, the account profile store, `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` and `@/modules`.

## Notes
- A spec using this helper must call `vi.mock('@api', ...)` with a `vi.fn()` for every cart operation it drives. Arm `getCart` before mounting, because `fetchCart` runs for real.
- `fetchProfile` is stubbed on purpose. An unmocked `GET /account` can reach a dev server that returns HTML, which publishes an empty viewer. The cart then resets and the page shows it empty.
- The `eslint-disable boundaries/dependencies` comment on the account store import is deliberate: the account barrel exports no store.
- `router` is a module-level singleton shared by every mount in a spec file.
- `selector()` casts to `VueWrapper` because the CSS-selector overload of `getComponent` is typed without `.vm`.
