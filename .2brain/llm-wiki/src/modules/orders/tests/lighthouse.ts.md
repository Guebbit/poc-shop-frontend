---
source: src/modules/orders/tests/lighthouse.ts
source_sha256: c9fec58eda827b3b50bf3c9f7533a1b9b52492c15af4e6f8358483946f199130
context_sha256: 7acb346f551453fdaf19874c58a3af0448cc79e306b90ebd9f959488e31c1cf3
generated_at: 2026-12-14T11:58:29.696523+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/lighthouse.ts

## Purpose
Declares the orders module's Lighthouse case: the staff data table. Each module contributes its own cases from its own `tests/` directory (see `docs/understand/tours.md`).

## Key elements
- `lighthouseCases`: a readonly array of `LighthouseCase` objects that the module exports. It currently holds one case:
  - `name`: `orders/sales`
  - `route`: `/en/sales/orders`
  - `persona`: `manager`

## Relationships
- Imports the `LighthouseCase` type (type-only) from `tests/support/lighthouse/case.ts`. That file defines the shape each entry must follow.

## Notes
- The file is pure data. It has no logic and no runtime imports.
- The route is the English-locale path (`/en/...`), and the case runs as the `manager` persona.
