---
source: src/modules/orders/domain/reorder.ts
source_sha256: eaa087460133ca3e5567a12dd33da3486092b7bb71cc8618d66eab21412ed07a
context_sha256: b838864f79a1eae67b97a2931ec2d796a360b39196b434a39cb0e90b14ee68d4
generated_at: 2026-12-14T11:53:26.290356+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/domain/reorder.ts

## Purpose
Pure domain rule (no Vue, no store) that interprets the server's answer to a reorder. The server returns one `MergeLineResult` per order line, and this file reads those results to report which products were not added cleanly. It never infers failures from what the cart currently holds.

## Key elements
- `ReorderedOrderLine`: minimal view of a past order line. It needs only `product: { id, title? }`, the product frozen on the order.
- `ReorderOutcome`: result shape with two arrays of display names, in the order's own order:
  - `gone`: products the cart did not take at all because they are gone from the catalogue.
  - `capped`: products added only in part, or not at all, because the line is at the cart's cap.
- `reorderOutcome(orderLines, results)`: builds a `productId` → name map (`title`, falling back to the id). It filters `results` by `reason`, with `'removed'` going to `gone` and `'capped'` going to `capped`. It maps each result to its name, falling back to the raw `productId` if the product isn't in the order lines.

## Relationships
- Listed as a neighbor of `src/modules/orders/domain/index.ts`, which is the domain module's entry point. The file's content doesn't show what `index.ts` re-exports.
- Imports the type `MergeLineResult` from `@types`.

## Notes
- The `summed` reason is deliberately ignored. The shopper asked for the order to be added on top of the cart, so summing is not news.
- Only the `removed` and `capped` reasons are reported. Any other reason is dropped.
- Names follow the order of `results`, not the order of `orderLines`.
- The file's header points to `docs/understand/domain-layer.md` for further documentation.
