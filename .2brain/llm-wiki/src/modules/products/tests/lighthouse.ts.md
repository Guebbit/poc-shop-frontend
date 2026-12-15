---
source: src/modules/products/tests/lighthouse.ts
source_sha256: c71b52c875a2cbaf4f6780c1d7ee80dbd3387dabd67fcd684eedc46f0526eec7
context_sha256: 7acb346f551453fdaf19874c58a3af0448cc79e306b90ebd9f959488e31c1cf3
generated_at: 2026-12-14T12:24:30.461318+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/lighthouse.ts

## Purpose
Declares the Lighthouse audit cases contributed by the products module: the product list and a single product page. Both are public and crawlable. The module doc comment points to `docs/understand/tours.md#cases-live-with-modules` for how cases are run.

## Key elements
- `lighthouseCases` (exported, `readonly LighthouseCase[]`): the module's case list. It has two entries:
  - `products/catalogue`: route `/en/products`, `seo: true`.
  - `products/detail`: route `/en/products/{subject:product.rich}`, `seo: true`.

## Relationships
- Imports the `LighthouseCase` type (type-only) from `tests/support/lighthouse/case.ts`. That type defines the shape of each entry (`name`, `route`, `seo`).

## Notes
- The detail route contains a `{subject:product.rich}` placeholder instead of a concrete product ID. This file doesn't show how it is resolved, so check the Lighthouse support code and docs for that.
- Each case is named `<module>/<case>`.
- Routes are hard-coded to the `/en` locale.
