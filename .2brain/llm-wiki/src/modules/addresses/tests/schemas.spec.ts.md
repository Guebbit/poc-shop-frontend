---
source: src/modules/addresses/tests/schemas.spec.ts
source_sha256: 5594b55fa2b0570d6c2200cbb64b5310d2c31f05251e3b83e254bb043e07db42
context_sha256: 46a9e8ae9617e1748e85355f48e302a7035d34813a25dff49b1b8259ff557e7f
generated_at: 2026-12-14T10:41:33.963489+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/tests/schemas.spec.ts

## Purpose
Vitest spec for `addressSchema`, the address-book entry form schema in `src/modules/addresses/schemas.ts`. It checks that the form's length limits match the API contract and that required fields are enforced.

## Key elements
- `validAddress`: a baseline valid entry. It has an empty `label` and `phone`, and non-empty `fullName`, `street`, `city`, `zip` and `country`. Tests override one field at a time.
- `accepts a minimal valid entry`: `safeParse(validAddress)` must succeed.
- `caps %s at the contract maximum` (`it.each`): covers `label`, `fullName`, `street`, `zip` and `phone`. For each field, a string of exactly `max` characters must pass and `max + 1` characters must fail.
- `requires %s` (`it.each`): setting `fullName`, `street`, `city`, `zip` or `country` to `''` must fail.

## Relationships
- Imports `addressSchema` from `../schemas` (`src/modules/addresses/schemas.ts`), the only unit under test.
- Imports the `createAddressBody*Max` constants (`LabelMax`, `FullNameMax`, `StreetMax`, `ZipMax`, `PhoneMax`) from `@api/schemas`. These are the API contract bounds, so the tests follow contract changes.

## Notes
- The bounds are deliberately not hardcoded. If the API contract changes a max, the tests adapt automatically. The form schema must then match the new bound, or the tests fail.
- `city` and `country` are tested as required but have no max-length test.
- `label` and `phone` are not in the required list. The baseline sets both to `''` and still passes, so they are optional or may be empty.
