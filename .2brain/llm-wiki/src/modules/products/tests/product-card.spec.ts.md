---
source: src/modules/products/tests/product-card.spec.ts
source_sha256: 208c755c0b9b3601f76285b7f52e0035036646e59a8917bdb384c8d892de00dc
context_sha256: 8811153929d0b4f34c4f8f55407890c0c7803f531649ffda73a5f2a8977a8469
generated_at: 2026-12-19T11:39:46.960647+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-card.spec.ts

## Purpose
Vitest component spec for `ProductCard.vue`, the shopper's catalogue tile. It checks what the card shows (price, availability badge), that only the title links to the product page, that contributed `product-actions` render without the products module knowing who supplied them, that guests are told to sign in, and that no staff controls appear.

## Key elements
- **Module mock of `@/modules/shop`**: keeps the real exports but overrides `backorderPromiseDays` with `ref(30)`, so backorder wording is deterministic.
- **`router`**: the real module routes (`collectModuleRoutes(enabledModules)`) mounted under `/:locale`, so the title link resolves to the real product route.
- **`SlotProbe`**: a stub component that renders a `slot-probe` button showing the `id` of the product it receives.
- **`mountCard(product, contributions = [], availability = {})`**: helper that does two things. It records availability via `recordAvailability` (default `in_stock`; passing `null` skips recording, which simulates a read that hasn't landed). Then it mounts `ProductCard` with the router, Vuetify and i18n plugins, and provides `contributions` under `SLOTS_KEY` as the `product-actions` slot.
- **`beforeEach`**: clears availability, sets a fresh Pinia, loads the `en` locale, and navigates to `/en/products`.
- **`describe('ProductCard — what a shopper reads')`**: covers these cases:
  - Price shown in the product's currency.
  - Badges for sold out, off-sale ("Not available right now", `data-shelf="off-sale"`), and preorder with a full allowance ("Preorders full").
  - Preorder with ship date, and backorder with either a date ("ships by …") or "ships within 30 days".
  - In stock, and no badge before availability loads.
  - Exactly one link (the title) pointing at `/en/products/<id>`.
  - No `row-edit` or `row-delete` staff controls.
- **`describe('ProductCard — the contributed actions')`**: covers these cases:
  - A contribution is rendered and handed the product.
  - A guest sees `product-card-login`.
  - A signed-in customer does not see it.

## Relationships
- `src/modules/products/components/ProductCard.vue`: the component under test.
- `src/modules/products/availability.ts`: supplies `recordAvailability` and `clearAvailability`, which seed and reset the availability state the card reads.
- `src/modules/products/tests/product-fixtures.ts`: supplies `aProduct()` for building products.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load to wire the modules into the core before mounting.
- `tests/support/unit/fake-session.ts`: `signInForTest()` is used in the signed-in test, alongside setting `useSessionStore().viewer` to a customer.

## Notes
- Assertions target `data-test` attributes (`product-card-price`, `product-card-availability`, `product-card-link`, `product-card-login`) and `data-shelf` values (`off-sale`, `preorders-full`, `preorder`, `backorder`).
- Availability is given to the card through the availability store, not as a prop. Per the helper's comment, the list's watcher normally does this.
- A product with `purchasable: false` reads as "not available" ahead of its stock status.
- A product with a future `releaseDate` and `out_of_stock` reads as "Preorders full", not "Sold out".
- In the backorder test, the "undated" product still gets an `availabilityDate` in its recorded availability. It also sets `id: 'p-undated'` and has no `restockDate`. The expected text is "ships within 30 days".
