---
source: src/modules/account/tests/schemas.spec.ts
source_sha256: a176c41224bf923b02bb191c7194995e29e783e16bc499246b50c6b4a0007852
context_sha256: 84a29143c4d41374fb48954b77878ef22f16add7e0ea0f8bda70e51d97fe54f7
generated_at: 2026-12-14T10:30:32.098550+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/schemas.spec.ts

## Purpose
Vitest spec that checks the boundary behavior of the login password field schema in `src/modules/account/schemas.ts`. It reads the length bounds from the generated `@api/schemas` contract instead of hardcoding them. A change to the API contract therefore updates the tests along with the form.

## Key elements
- `describe('loginPasswordSchema')` — the only suite. It contains one test, `enforces the login operation bounds at their exact boundaries`.
- The test calls `loginPasswordSchema.safeParse` on `'a'`-repeated strings of four lengths:
  - `loginBodyPasswordMin` — expected to pass.
  - `loginBodyPasswordMin - 1` — expected to fail.
  - `loginBodyPasswordMax` — expected to pass.
  - `loginBodyPasswordMax + 1` — expected to fail.

## Relationships
- Imports `loginPasswordSchema` from `../schemas` (`src/modules/account/schemas.ts`), which is the unit under test.
- Imports `loginBodyPasswordMin` and `loginBodyPasswordMax` from `@api/schemas`. These are the source of truth for the bounds.

## Notes
- Because the bounds come from `@api/schemas`, the test only checks that the form schema matches the API contract. It does not pin specific numeric limits.
- The test checks only the `success` flag. It does not check error messages or issue details.
