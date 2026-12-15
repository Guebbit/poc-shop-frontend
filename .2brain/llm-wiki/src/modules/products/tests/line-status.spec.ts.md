---
source: src/modules/products/tests/line-status.spec.ts
source_sha256: 2299687ee15fcfdad11d0008783f1b327111eaec86d3057f510a00e7dd18f399
context_sha256: 854969208a6eb55b5b9f74c4db568442b29a238aa7f6e67706c1489cedebd879
generated_at: 2026-12-14T12:24:35.528431+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/line-status.spec.ts

## Purpose
Vitest unit tests for `lineStatusOf`, which decides the single status a saved line (cart or wishlist) is shown for its product. It uses the server's stock answer plus product details. The tests are pure: no component mount and no store.

## Key elements
- `describe('lineStatusOf')` contains one table-driven `it.each` and one standalone test.
- The table of `[name, LineFacts, LineStatus]` rows asserts `lineStatusOf(facts)` returns the expected status:
  - `removed`: the product is removed, even if it is also off sale.
  - `off-sale`: not purchasable, with availability `out_of_stock`.
  - `sold-out`: availability `out_of_stock`.
  - `too-many`: quantity above `quantityAvailable`.
  - `ok`: quantity equal to `quantityAvailable`, no limit, no quantity (wishlist line), or availability not loaded.
  - `preorder`: availability `preorder`.
  - `ships-later`: availability `backorder`, or an in-stock product with `quantityBackordered` set.
- The standalone test checks that `too-many` outranks a `preorder` availability.

## Relationships
- Imports `lineStatusOf`, `LineFacts` and `LineStatus` from `../domain`, the barrel at `src/modules/products/domain/index.ts`.
- The behavior under test is in `src/modules/products/domain/line-status.ts`. The barrel is the only import path used here.

## Notes
- The cases show the precedence order: `removed` beats `off-sale`, and `too-many` beats `preorder` and backorder.
- An off-sale product is read as `out_of_stock` by the server, but the status is `off-sale` rather than `sold-out`.
- A missing `quantity`, `quantityAvailable` or `availability` is treated as `ok`.
