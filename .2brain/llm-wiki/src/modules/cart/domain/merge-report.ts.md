---
source: src/modules/cart/domain/merge-report.ts
source_sha256: a0c7a813963cab1b9253df7efa6cbc53f3186a2fed6dd63abe97a217d29d7344
context_sha256: 63d68a75ddae8dd838c7bfd20744375662ed446c8479395f709e04a9536a9a9f
generated_at: 2026-12-14T10:51:20.014435+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/domain/merge-report.ts

## Purpose
Pure domain rules for the cart merge report: given the answer from `POST /cart/merge` (one result per submitted guest line, plus a warning for each line stock held back), it picks which lines are worth telling the shopper about and classifies what kind of news each is. It has no store access and no markup. A line that landed exactly as asked is not news.

## Key elements
- **`MergeReportLine`**: an interface describing one report line. Its fields are `productId`, `requested` (what the guest cart held), `resulting` (what the cart holds after the merge), an optional `reason` (`MergeLineReason`, present when the two quantities differ), and an optional `warning` (`CartWarningCode`, present when stock held something back).
- **`MergeReportKind`**: the union `'gone' | 'sold-out' | 'short' | 'changed'`.
  - `gone`: the product could not be added at all.
  - `sold-out`: stock cannot be bought (sold out or off sale).
  - `short`: fewer than asked.
  - `changed`: the quantity only differs from what was asked.
- **`changedMergeLines(lines, warnings = [])`**: keeps only the result lines that carry a `reason` or a matched warning. It preserves server order and attaches each line's warning code.
- **`mergeReportKind(line)`**: maps a `MergeReportLine` to a `MergeReportKind`:
  - `reason` of `removed` or `cart_full` gives `gone`.
  - Otherwise `MERCHANDISE_OUT_OF_STOCK` gives `sold-out`.
  - Otherwise `MERCHANDISE_NOT_ENOUGH_STOCK` gives `short`.
  - Anything else gives `changed`.

## Relationships
- Imports only types (`CartWarning`, `CartWarningCode`, `MergeLineReason`, `MergeLineResult`) from `@types`.
- `src/modules/cart/domain/index.ts` is a sibling in the domain folder; it is the likely barrel that exposes this module.
- `src/modules/cart/store.ts` is a graph neighbor that sits on the store side. This file is deliberately free of store concerns, so presumably the store consumes it.
- Tests: `merge-report.spec.ts` covers the rules directly. `merge-report-alert.spec.ts` and `cart-view.spec.ts` are neighbors that relate to presenting the report.

## Notes
- **Warning matching:** each warning is matched to a line by `productId` and `warning.resulting === resulting`, and is consumed once (spliced from a copy of `warnings`). A product listed twice therefore gets its warnings assigned in server order, one per result.
- **`gone` outranks stock:** `mergeReportKind` checks `reason` before `warning`, so a `removed` or `cart_full` line is `gone` even if it also has a stock warning.
- **`changed` is the fallback:** any line whose reason is something other than `removed` or `cart_full` and that has no recognised stock warning is `changed`.
