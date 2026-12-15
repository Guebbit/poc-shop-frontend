---
source: src/modules/products/components/ProductCard.vue
source_sha256: 068754d5dd32d96e3229c3a4c2e350dc5d45e86fc05ea20c327ce9e878e7bee5
context_sha256: 2072d600bea1b1eee94665af0c908c53fb44b438240e715e880aecf8c9d7909e
generated_at: 2026-12-14T12:19:04.160072+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/components/ProductCard.vue

## Purpose
Shopper-facing card for one product in the catalogue grid. It shows the picture, title (linked to the product page), price, an availability badge, and the action buttons other modules contribute through the `product-actions` slot. It has no staff controls. Edit and delete live in the staff table.

## Key elements
- **Props**: `product: Product` (from `@types`).
- **`productActions`**: from `useSlot('product-actions')`. The card renders each contributed component with `:product="product"`, so it never knows who contributes. This is the same slot the product page hosts.
- **`isAuth`**: from `useSessionStore()` via `storeToRefs`. When it is false, the card shows a "login to buy" hint (`product-card.login-to-buy`).
- **`SHELF_LABELS`**: maps each `ShelfState` to an i18n key. The keys are written as literals so a translation check can find them.
- **`SHELF_COLORS`**: maps each `ShelfState` to a `ThemeColor`. It uses `satisfies Record<ShelfState, ThemeColor>`, so a new state fails the type check.
- **`shelf`** (computed): `shelfStateOf(product, availabilityOf(product.id), new Date())`. It is `undefined` while availability is loading, and then no badge is shown.
- **`shelfText`** (computed): the badge text.
  - It is an empty string when there is no shelf state.
  - A `backorder` product with no `restockDate` uses `product-card.backorder-undated` with `days` from `backorderPromiseDays`.
  - Every other state uses `SHELF_LABELS[shelf]`. It passes `date` (`formatDay(availabilityDate)`) and `count` (`quantityAvailable`, defaulting to 0). `quantityAvailable` is also passed as the plural argument.
- **Template**: a `v-card` (`data-test="product-card"`) containing:
  - A decorative `LazyImage` with empty `alt`, using the thumbnail and a 360×240 size.
  - An `h3` with a `RouterLink` to the `ProductTarget` route, built with `routerLinkI18n`.
  - The price from `formatCurrency`.
  - A `v-chip` availability badge, which has a `data-shelf` attribute.
  - The actions row.
  - The login hint.

## Relationships
- `src/modules/products/domain/index.ts` (with the state defined in `src/modules/products/domain/shelf-state.ts`): supplies `shelfStateOf` and the `ShelfState` type.
- `src/modules/products/availability.ts`: supplies `availabilityOf`, which the card calls with the product id to get the server availability, including `availabilityDate` and `quantityAvailable`.
- `src/modules/products/tests/product-card.spec.ts`: tests the card. The `data-test` attributes (`product-card`, `product-card-link`, `product-card-price`, `product-card-availability`, `product-card-login`) are the hooks it can target.
- `src/modules/products/views/ProductsList.vue`: likely host of the catalogue grid. The file itself does not show that.
- `src/modules/products/index.ts`: module entry point. This file does not import it.
- `@/modules/shop` (not a graph neighbor): supplies `backorderPromiseDays`, used in the undated-backorder text.

## Notes
- **Single link**: the title link's `after:absolute after:inset-0` layer makes the whole card one click target. The action buttons sit above it with `relative z-1`. The product is therefore announced once to screen readers.
- **Decorative image**: the image has an empty `alt` because the title link already names the product.
- **Two-line title**: the title reserves two lines (`sm:min-h-12`) so prices line up across a row.
- **Shelf precedence**: per the source comment, "off sale" outranks the server's availability.
