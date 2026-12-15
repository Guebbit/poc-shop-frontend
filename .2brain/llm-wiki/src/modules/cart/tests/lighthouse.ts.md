---
source: src/modules/cart/tests/lighthouse.ts
source_sha256: 824dcdfcfdb103ce0468cb52d9e3cc5ae3540054a28b8bae7f0670182904a3a7
context_sha256: 7acb346f551453fdaf19874c58a3af0448cc79e306b90ebd9f959488e31c1cf3
generated_at: 2026-12-14T11:03:31.349981+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/lighthouse.ts

## Purpose
Declares the Lighthouse audit cases owned by the cart module: the guest cart and the signed-in checkout, each measured after one product has been added. Neither route is crawled, so neither is SEO-audited (see `docs/understand/tours.md#cases-live-with-modules`).

## Key elements
- `addRichProduct(page, context)`: a `prepare` step. It opens `/en/products/<product.rich id>` using `context.origin` and `context.subjects['product.rich']`, waits for `[data-test=add-to-cart]`, and clicks it. It then waits for network idle (500 ms idle time, 5 s timeout).
- `lighthouseCases`: the exported, readonly `LighthouseCase[]` for this module:
  - `cart/guest`: route `/en/cart`, prepared with `addRichProduct`.
  - `cart/checkout`: route `/en/cart`, `persona: 'user'` (signed in), prepared with `addRichProduct`.

## Relationships
- Imports the `LighthouseCase` and `PrepareContext` types from `tests/support/lighthouse/case.ts`. They define the shape of the cases and of the `prepare` context (app origin and seeded row ids).
- Uses `Page` and `TimeoutError` from `puppeteer-core`.

## Notes
- Only the network-idle wait tolerates a `TimeoutError`, because a signed-in page may poll and never go quiet. Other errors are rethrown. A missing add-to-cart button therefore fails the case instead of measuring an empty cart.
- Both cases share the same `prepare` function. They differ only in name and persona.
