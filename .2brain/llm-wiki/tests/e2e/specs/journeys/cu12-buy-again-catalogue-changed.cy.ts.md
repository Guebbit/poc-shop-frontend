---
source: tests/e2e/specs/journeys/cu12-buy-again-catalogue-changed.cy.ts
source_sha256: c5211d455503418beff9ef3ebe76f51b9c9d72cd09d1dc039ff59ce442bf658c
context_sha256: c194cc8f57bff4c4b7369a72fe522c18e4656d3a5868d3088131f949276d0081
generated_at: 2026-12-14T13:54:45.342765+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu12-buy-again-catalogue-changed.cy.ts

## Purpose
Cypress end-to-end journey "CU12 · Buy again after the catalogue changed". It opens an old order whose three products have met different fates (untouched, picture replaced, deleted). It checks that the order page shows live pictures, and that "buy again" puts only the still-purchasable lines in the cart. It also checks that the notice names the dropped line. Nothing is paid, so card budgets are untouched. The file header declares `requires-module: cart, orders, products`.

## Key elements
- `OrderLine` (interface): an order line as the API serves it, with `product: { id, title }` and an optional `current: { imageUrl? }`. `current` is absent once the product is gone.
- `Fate` (type): `'untouched' | 'replaced' | 'deleted'`.
- `fateOf(line)`: returns `'deleted'` if `current` is undefined. Otherwise it returns `'replaced'` if `current.imageUrl` matches `UPLOAD_PATH`, and `'untouched'` if not.
- The `describe` block has a `beforeEach` and one `it` test:
  - `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
  - The test logs in as `user` and resolves the order id with `cy.subjectId('order.mixedImageStates')`.
  - It visits `/en/orders/<id>` and fetches the order through `cy.apiAs`.
  - It asserts the line fates sort to exactly `['deleted', 'replaced', 'untouched']`.
  - For each line it checks the `[data-test=lazy-image]` inside the matching `[data-test=order-item]`:
    - Deleted lines must have `data-placeholder="true"`.
    - Other lines must have no placeholder, and the `img` `src` must contain the live `imageUrl`.
    - Every line's visible `img` must have decoded (`naturalWidth > 0`).
  - It clicks `[data-test=order-reorder]` and expects a "no longer sold" notice containing the deleted product's title. It also expects the path to end in `/cart`.
  - The cart must show `lines.length - 1` `cart-item` entries. `GET /cart` must return exactly the product ids of the non-deleted lines.

## Relationships
- Imports `UPLOAD_PATH` from `tests/support/e2e/images.ts`. It is a regex used in `fateOf` to tell a content-hashed uploaded replacement picture from a seeded one under `/images/seed/`.

## Notes
- Fates are read from the API, not hard-coded. The test passes only if the seeded order has one line of each fate.
- The `img:not([aria-hidden])` selector skips hidden images. The decode check guards against a 404 leaving a zero-width image.
- `toSorted()` is used for order-independent comparisons.
