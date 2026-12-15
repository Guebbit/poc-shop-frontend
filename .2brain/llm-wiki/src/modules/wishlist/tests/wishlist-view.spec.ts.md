---
source: src/modules/wishlist/tests/wishlist-view.spec.ts
source_sha256: b2ed42cbf7378b5f378c6b81f427704261e2837cde18be5d8586cd4844e89bc6
context_sha256: 0669be2bac6d3191b9bf74e58c9905d527ce756e4abd230094e399abcf0d0e88
generated_at: 2026-12-14T13:24:10.324725+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/tests/wishlist-view.spec.ts

## Purpose
Unit spec that mounts the real `Wishlist.vue` page against a real memory-history router and seeded Pinia stores. It covers the page shapes the browser suite would otherwise need a database for. Its central check is that each item link's href carries the product ID while its text shows the product TITLE.

## Key elements
- **`router`**: a `createRouter` with `createMemoryHistory`. It nests `collectModuleRoutes(enabledModules)` under a `/:locale` parent, the same way `src/app/router/index.ts` does. This lets real href resolution be asserted instead of a `RouterLink` stub.
- **`PRODUCT_ID` / `PRODUCT_TITLE`**: deliberately different values, so a link built from the title instead of the id fails.
- **`mountWishlist(productIds, availabilities?, product?)`**:
  - sets `wishlist.items` directly;
  - resets and records availability;
  - seeds the products store (price `1.00`, `EUR`, `NO_PRODUCT_ACTIONS`, plus `purchasable`/`active`/`imageUrl` overrides);
  - mocks `fetchWishlist` and the product reads, so no transport is exercised;
  - mounts the view with the router, vuetify and i18n plugins.
- **`signInAsShopper()`**: calls `signInForTest()` and sets a `customer` viewer on the session store.
- **`mountFailing()`**: mounts with `fetchWishlist` rejecting once and then succeeding with one line. It returns the wrapper and the spy.
- **`beforeEach`**: creates a fresh Pinia, signs in, loads the `en` locale and navigates to `/en/wishlist`.
- **Test groups**:
  - *the link on a saved item*: checks the href is `/en/products/<id>`, the text is the title, and the resolved route is named `ProductTarget` with params `{ locale, id }`.
  - *the item list*:
    - one card per line;
    - an unknown product reads "No longer available";
    - the `LazyImage` `src` is the product's image URL;
    - both action `aria-label`s contain the title;
    - the empty state shows no cards.
  - *each line wears its availability*:
    - a buyable line shows no marker;
    - "Sold out" and "Not available right now" lines can still move to the cart;
    - a removed line (`active: false`) shows "No longer available" and is the only one with move-to-cart disabled. Remove stays enabled.
  - *a failed load*:
    - the failure state shows instead of "Nothing saved yet";
    - Retry refetches (2 calls) and shows the item;
    - a retry that returns nothing shows the plain empty state.

## Relationships
- **`src/modules/wishlist/views/Wishlist.vue`**: the component under test, mounted via `@vue/test-utils`.
- **`src/modules/wishlist/store.ts`**: `useWishlistStore` supplies `items`, and `fetchWishlist` is spied on.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at import time, before the router is built.
- **`tests/support/unit/fake-session.ts`**: `signInForTest()` is used by `signInAsShopper`.
- **`src/modules/cart/tests/guest-cart.property.spec.ts`**: no interaction is visible in this file. It is presumably related through shared test-support code.
- **Products module test helpers**: `seedProducts`, `spyOnProductReads` and `NO_PRODUCT_ACTIONS` come from `products/tests/`. `recordAvailability` and `clearAvailability` come from the `@/modules/products` barrel.

## Notes
- Availability is read from the shared availability store, not from the wishlist, which holds ids only. The server reports both sold-out and off-sale as `out_of_stock`, and the product details (`purchasable`, `active`) tell them apart.
- `loadLocale('en')` must finish first. Otherwise `t()` returns keys and the label assertions compare key to key.
- The test-support imports use relative `../../../../tests/support/unit/...` paths, not aliases.
