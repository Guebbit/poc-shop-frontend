---
source: src/modules/cart/domain/merge-report.ts
source_sha256: a0c7a813963cab1b9253df7efa6cbc53f3186a2fed6dd63abe97a217d29d7344
context_sha256: 0a20043c262a28326140081924c6b10268b05b6139bd74de5f78f0151740fda4
generated_at: 2026-12-19T11:21:05.687461+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/domain/merge-report.ts

## Purpose
Holds the pure rules for a cart merge report. After `POST /cart/merge`, the server returns one result per submitted guest line, plus a warning for each line that stock held back. This file picks the lines worth telling the shopper about and classifies each by the kind of news it is. It has no store access and no markup. A line that landed exactly as asked is not reported.

## Key elements
- **`MergeReportLine`** (interface): one reportable line.
  - `productId`: the product's id.
  - `requested`: what the guest cart held.
  - `resulting`: what the cart holds after the merge.
  - `reason?`: a `MergeLineReason` explaining why the two differ.
  - `warning?`: a `CartWarningCode` describing what stock did to the line.
- **`MergeReportKind`** (type): `'gone' | 'sold-out' | 'short' | 'changed'`.
  - `gone` outranks the others. It means the product could not be added at all, so there is no stock question left.
  - `sold-out` means stock cannot be bought (sold out or off sale).
  - `short` means fewer than asked.
  - `changed` means only the quantity differs.
- **`changedMergeLines(lines, warnings = [])`**: filters the server's `MergeLineResult[]` down to lines that have a `reason` or a matching warning.
  - It keeps the server's order.
  - It attaches each warning's `code` as `warning`.
- **`mergeReportKind(line)`**: classifies a `MergeReportLine`.
  - `reason` of `removed` or `cart_full` gives `gone`.
  - Otherwise warning `MERCHANDISE_OUT_OF_STOCK` gives `sold-out`.
  - Otherwise warning `MERCHANDISE_NOT_ENOUGH_STOCK` gives `short`.
  - Anything else gives `changed`.

## Relationships
- Imports the types `CartWarning`, `CartWarningCode`, `MergeLineReason` and `MergeLineResult` from `@types`.
- It sits in the cart `domain` folder, which has an `index.ts`.
- `src/modules/cart/store.ts` is a neighbor, so it likely consumes these functions for the merge answer. The file itself only states that it has no store dependency.
- Tests: `src/modules/cart/tests/merge-report.spec.ts` covers it directly. `src/modules/cart/tests/merge-report-alert.spec.ts` and `src/modules/cart/tests/cart-view.spec.ts` are related neighbors. `tests/unit/scripts/ci/known-until.spec.ts` is also a graph neighbor.

## Notes
- Warnings are matched to results by `productId` and `resulting`. Each warning is consumed once, in server order. This handles a product listed twice, which has two results and possibly two warnings.
- A warning whose `productId` and `resulting` match no line is dropped silently.
- `mergeReportKind` is order-sensitive. `reason` is checked before `warning`, so a `gone` line never reports a stock kind.
