---
source: src/modules/orders/tests/reorder-domain.spec.ts
source_sha256: e03fed7a5f41fa9968d8d4270a8f2fa14b759559dc26de1c94ccde9bfb7d906d
context_sha256: b838864f79a1eae67b97a2931ec2d796a360b39196b434a39cb0e90b14ee68d4
generated_at: 2026-12-14T12:01:45.419429+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/reorder-domain.spec.ts

## Purpose
Vitest unit tests for `reorderOutcome`, a pure domain function that takes the frozen lines of a past order and the answer to a reorder (a list of `MergeLineResult`). It reports which lines did not land cleanly. Because the function is pure, the cases are plain arrays with no mocks or setup.

## Key elements
- `result(productId, reason?)`: local test helper. It builds a `MergeLineResult` with `requested: 1` and `resulting: 1`, and adds `reason` only if one is given.
- `describe('reorderOutcome')` has three cases:
  - **Clean landing:** a `'summed'` reason counts as clean. The output is `{ gone: [], capped: [] }`, and the answer order differs from the lines order.
  - **Sorting:** `'removed'` results go to `gone` and `'capped'` results go to `capped`. Lines with no reason are skipped. Both lists are in the order the answer came, and each entry is the line's product `title`.
  - **Title fallback:** when the frozen line's `title` is an empty string, the product `id` is used as the name.

## Relationships
- Imports `reorderOutcome` from `../domain`, which resolves to `src/modules/orders/domain/index.ts`. That is the only code under test.
- Imports the `MergeLineResult` type from `@types`. It is used only to type the helper's `reason` and return value.

## Notes
- The tests show the input shape: lines are `{ product: { id, title? } }`, and results are matched to lines by `productId`.
- In the first test, the last line's product (`b`) has no `title` at all. That is fine because nothing is reported for it.
