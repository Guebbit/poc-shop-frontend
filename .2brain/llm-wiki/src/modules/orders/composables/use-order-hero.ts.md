---
source: src/modules/orders/composables/use-order-hero.ts
source_sha256: dbca8ac648abc65f126bb73bb9ceea999886104ffcdcd870051f9b28deb7e2ee
context_sha256: 28c568cc255f619721af094d22bfde022ab326995a79ba208665ff2093aa028a
generated_at: 2026-12-14T11:52:59.954432+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/composables/use-order-hero.ts

## Purpose
Provides the hero texts shown on every order-detail page (heading, subheading and translated status), derived from the store's current order. Each page supplies only its own fallback heading translation key.

## Key elements
- **`useOrderHero(currentOrder, targetId, pageTitleKey)`**: composable that returns `{ heroTitle, heroDescription, orderStatus }`.
  - `currentOrder`: `Ref<Order | OrderListItem | undefined>`.
  - `targetId`: getter for the routed order id.
  - `pageTitleKey`: translation key of the page title.
- **`heroTitle`**: computed. Resolves to the loaded order's `id`, then the route id (while the order loads), then `t(pageTitleKey)`.
- **`heroDescription`**: computed. For a whole (detail) order, uses `notes`, falling back to `email`. The result goes through `formatText`, so a missing value shows the empty-value glyph.
- **`orderStatus`**: computed. Returns `t('orders-form.status-<status>')`, or `EMPTY_VALUE` if the order has no status yet.

## Relationships
- **`src/modules/orders/domain/whole-order.ts`**: supplies `isWholeOrder`, which tells a full order apart from a list-seeded `OrderListItem` before `notes` and `email` are read.
- **`src/modules/orders/views/OrderEdit.vue`** and **`src/modules/orders/views/OrderTarget.vue`**: the order-detail pages that call this composable. Each passes its own `pageTitleKey`.
- **`src/modules/orders/index.ts`** and **`src/modules/orders/tests/orders-list-view.spec.ts`**: related through the dependency graph. The file itself shows no direct interaction with either.

## Notes
- `notes` and `email` exist only on detail orders. A list-seeded row shows the empty-value glyph as its subheading until the full order is read.
- `targetId` is a getter (`() => string | undefined`), not a ref. This lets the heading react to route changes inside the computed.
- `heroTitle` is not passed through `formatText`. Only the description is.
- External imports: `EMPTY_VALUE` and `formatText` from the shared formatters utility, `useI18n` from `vue-i18n`, and the `Order` and `OrderListItem` types from `@types`.
