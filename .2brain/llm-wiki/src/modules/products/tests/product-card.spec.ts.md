---
source: src/modules/products/tests/product-card.spec.ts
generated_at: 2026-12-14T12:24:52.181521+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-card.spec.ts

## Purpose
Vitest unit spec for `ProductCard.vue`, the shopper's catalogue tile. It checks what the card displays (price, availability badge), that the title is the only link to the product page, that contributed `product-actions` render without the products module knowing who supplies them, that guests are told to sign in, and that no staff controls appear.

## Key elements
- **`vi.mock('@/modules/shop', …)`**: keeps the real shop module but overrides `backorderPromiseDays` with `ref(30)`, so the backorder wording is deterministic.
- **`wireModulesIntoCore()`**: called at module load to wire modules into the core before any mounting.
- **`router`**: a memory-history router built from `collectModuleRoutes(enabledModules)` under `/:locale`. The title link therefore resolves to the app's real product route.
- **`SlotProbe`**: a stand-in contributed component. It renders a button showing the `id` of the product it is given.
- **`mountCard(product, contributions = [], availability = {})`**: mounts `ProductCard` with the router, Vuetify and i18n plugins. It provides `SLOTS_KEY` with `{ 'product-actions': contributions }`.
  - Unless `availability` is `null`, it first calls `recordAvailability(...)`, defaulting to `in_stock`.
  - Passing `null` simulates an availability read that hasn't landed.
- **`beforeEach`**: calls `clearAvailability()`, sets a fresh Pinia, loads the `en` locale, then navigates to `/en/products`.
- **`describe('ProductCard — what a shopper reads')`** covers:
  - Price shown with the product's currency.
  - Availability badge text and `data-shelf` values: "Sold out", "Not available right now" (`off-sale`), "Preorders full" (`preorders-full`), "Preorder · ships …" (`preorder`), "Backorder · ships by …" and "Backorder · ships within 30 days" (`backorder`), and "In stock".
  - No badge when availability isn't loaded.
  - Exactly one `<a>`, the title link to `/en/products/<id>`.
  - No `row-edit` or `row-delete` controls.
- **`describe('ProductCard — the contributed actions')`** covers:
  - Each contribution is rendered and handed the product.
  - A guest sees `product-card-login`.
  - A signed-in customer does not see it.

## Relationships
- **`src/modules/products/components/ProductCard.vue`**: the component under test.
- **`src/modules/products/availability.ts`**: supplies `recordAvailability` and `clearAvailability`. They seed and reset the availability the card reads. The spec stands in for the list's watcher by calling them directly.
- **`src/modules/products/tests/product-fixtures.ts`**: `aProduct(...)` builds `Product` test data.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore` sets up module wiring.
- **`tests/support/unit/fake-session.ts`**: `signInForTest` is used in the signed-in case.
- It also uses `@/kernel/slots`, `@/kernel/registry`, `@/modules`, `@/i18n` and `@/ui/vuetify`, and reads the session store from `@/infrastructure/session.ts`.

## Notes
- Element lookups use `data-test` attributes. Badge state is also asserted through `data-shelf`.
- Badge precedence cases: an off-sale product (`purchasable: false`) reads "Not available right now" even when stock is out. A product with a future `releaseDate` and `out_of_stock` reads "Preorders full" rather than "Sold out".
- The signed-in test calls `signInForTest()` and also sets `session.viewer` to a customer, both before mounting.
- Date assertions only match the year (`2027`) and don't check the exact formatted text.
- In the backorder test, the case named `undated` actually passes `availabilityDate: '2027-01-20'` and no `restockDate` on the product. It expects the "within 30 days" wording.
