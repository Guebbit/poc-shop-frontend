---
source: tests/unit/scripts/lighthouse/route.spec.ts
source_sha256: 01cb3d50ca3b7867ab5cd0848f90c28380a2e6326cca18d9ec551b21c4896fff
context_sha256: c765478ed6c138346868f261b53b9c590b40a2f397632d66f295aca398700e40
generated_at: 2026-12-14T15:05:01.289017+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/lighthouse/route.spec.ts

## Purpose
Vitest unit tests for `resolveRoute` from `scripts/lighthouse/route.ts`. They cover how `{subject:x}` placeholders in a Lighthouse case's route are replaced with published subject ids.

## Key elements
- **`describe('resolveRoute')`** holds three cases:
  - **Placeholder substitution:** `/en/products/{subject:product.rich}` with `{ 'product.rich': '42' }` resolves to `/en/products/42`.
  - **No placeholders:** `/en/cart` with `{}` is returned unchanged.
  - **Missing subject:** `/x/{subject:nope}` with `{ 'order.paid': '7' }` throws. The error message must match `/"nope".*published: order\.paid/`, so it names the missing subject and lists the subjects that were published.

## Relationships
- Imports `resolveRoute` from `scripts/lighthouse/route.ts`, via the relative path `../../../../scripts/lighthouse/route`. That is the only module under test.
- `resolveRoute` takes a route string and a map of subject key to id.

## Notes
- The error test uses a regex, so the exact wording around the quoted subject name and the `published:` list is not pinned. Only the quoted name and the `published: <keys>` fragment are.
- Subject keys can contain dots (`product.rich`, `order.paid`). The test treats these as plain keys in the map, not as nested paths.
