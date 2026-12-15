---
source: src/modules/products/domain/line-status.ts
source_sha256: 3fd4da7aeab43e439385a0beb49c35b5ba81bc615d7a889ee165e099c9ee40e3
context_sha256: 63358ff1195f4c6ade4faf924266f06ecdee1a44529572d52fb52ed8e557a70e
generated_at: 2026-12-14T12:20:14.521450+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/domain/line-status.ts

## Purpose
Collapses what a saved line (cart line or wishlist line) knows about its product into a single `LineStatus` value. The server reports "removed", "off sale" and "sold out" all as `out_of_stock`, so this file separates them using product details the screen already holds. It is pure (no store, no copy), so the cart, the wishlist and the merge alert all use the same ranking.

## Key elements
- `LineStatus` is a union ordered most severe first: `removed`, `off-sale`, `sold-out`, `too-many`, `preorder`, `ships-later`, `ok`.
- `LineFacts` is the input shape:
  - `removed` is required. It is true when the product's read settled without it, or when it is hidden (`active === false`).
  - `purchasable`, `availability`, `quantity`, `quantityAvailable` and `quantityBackordered` are optional.
  - `purchasable` and `availability` are absent while details or availability load. `quantity` is absent for a wishlist line. An absent `quantityAvailable` means no limit.
- `lineStatusOf(facts)` returns the status for the given facts. It checks the following in order, and the first match wins:
  1. `removed` gives `removed`.
  2. `purchasable === false` gives `off-sale`.
  3. `availability === 'out_of_stock'` gives `sold-out`.
  4. `quantity > quantityAvailable` gives `too-many`. Both values must be defined.
  5. `availability === 'preorder'` gives `preorder`.
  6. `availability === 'backorder'` or `quantityBackordered > 0` gives `ships-later`.
  7. Otherwise `ok`.

## Relationships
- `src/modules/products/domain/index.ts` is the domain barrel that exposes this module.
- `src/modules/products/composables/use-product-lines.ts` is a neighbor in the dependency graph. It is a likely consumer that supplies the facts.
- `src/modules/products/tests/line-status.spec.ts` is the spec for this file.
- It imports only the `Availability` type from `@types`.

## Notes
- Unknown data does not raise a warning. While availability is loading, the result is `ok`.
- `too-many` is derived from comparing the line's quantity with `quantityAvailable`. It is not an availability word from the server, which follows Shopify's reading.
- `ships-later` covers both whole-line backorder and a partial case where `quantityBackordered` is above 0.
- The file produces status codes only. Copy and wording live elsewhere.
