---
source: src/modules/cart/tests/merge-report.spec.ts
source_sha256: 597d1e2ddd0546994dec72254c36540cc34e2b138a1fd4325f728838cd2328bc
context_sha256: 2ea6f0abb255e8a97f894db3a0501a0aad388fd3a4e41365a45abd0b663388ad
generated_at: 2026-12-14T11:03:48.202170+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/merge-report.spec.ts

## Purpose
Vitest spec for the merge-report logic in the cart domain. It pins down which lines of a merge answer are shown to the shopper (`changedMergeLines`) and how each shown line is classified (`mergeReportKind`). Numbers from the server are expected to pass through untouched.

## Key elements
- `aLine(line)`: test helper building a `MergeLineResult` that defaults to `requested: 1, resulting: 1` (landed as asked); only `productId` is required.
- `aWarning(warning)`: test helper building a `CartWarning` defaulting to `productId: 'p1'`, `requested: 1`, `resulting: 0`; only `code` is required.
- `describe('changedMergeLines')`: covers these behaviors:
  - Keeps lines that have a `reason`, a matching warning, or are gone (`resulting: 0`), in the original answer order. A plain line that landed as asked is dropped.
  - Kept lines carry `productId`, `requested`, `resulting`, `reason`, and a `warning` code (e.g. `'MERCHANDISE_NOT_ENOUGH_STOCK'`) unchanged.
  - When one product appears on two lines, each line gets its own warning. In the test, the warnings are matched by their numbers.
  - Returns `[]` when every line landed as asked, and for an empty answer. The warnings argument can be omitted.
- `describe('mergeReportKind')`: a table-driven (`it.each`) test of the classification:
  - `gone`: `reason` is `removed` or `cart_full`. This wins even when a warning is also present.
  - `sold-out`: warning `MERCHANDISE_OUT_OF_STOCK`, with or without a `summed` reason.
  - `short`: warning `MERCHANDISE_NOT_ENOUGH_STOCK`, with or without a `summed` reason.
  - `changed`: `summed` or `capped` reason with no warning.

## Relationships
- Imports `changedMergeLines` and `mergeReportKind` from `../domain` (`src/modules/cart/domain/index.ts`). This is the barrel for the implementation in `src/modules/cart/domain/merge-report.ts`, the code under test.
- Imports the `CartWarning` and `MergeLineResult` types from `@types`, used only for the test builders.

## Notes
- A warning is matched to a line when the product matches and the numbers fit. The "two lines" test uses different `requested` values (3 and 5) to show this.
- `mergeReportKind` precedence, as shown by the cases: gone, then sold-out, then short, then changed.
