---
source: src/modules/orders/tests/schemas.spec.ts
source_sha256: 186f998b16971a57b03abc007a50b2e920026f9247f4152084eb5ce4e25093c3
context_sha256: e511dcea58f89bde3530b167dee0ba038b161518ea9ad4912dd12d025a7395d3
generated_at: 2026-12-14T12:02:18.067675+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/schemas.spec.ts

## Purpose
Vitest spec for `shippingAddressCorrectionSchema`, the staff shipping-address correction form schema in `src/modules/orders/schemas.ts`. It checks that the schema's length limits match the API contract. The limits are imported from `@api/schemas`, not hardcoded, so a contract change moves the tests with it.

## Key elements
- `validAddress`: a baseline valid address (`fullName`, `street`, `city`, `zip`, `country`, `phone`). Its `phone` is an empty string. Tests change one field at a time from this baseline.
- `accepts a minimal valid address`: `safeParse(validAddress)` succeeds.
- `caps %s at the contract maximum` (`it.each`): runs for `fullName`, `street`, `city`, `zip` and `phone`. Each is paired with its `correctOrderShippingAddressBodyOne<Field>Max` constant from `@api/schemas`. A string of exactly `max` characters must pass, and `max + 1` characters must fail.
- `refuses a required field that is only whitespace`: a `street` of `'   '` must fail.

## Relationships
- Tests `shippingAddressCorrectionSchema` from `../schemas` (`src/modules/orders/schemas.ts`), using only `safeParse(...).success`. This is the file's only graph neighbor.

## Notes
- The boundary values come from five constants imported from `@api/schemas`, outside the graph neighbors. They are the source of truth for the limits.
- `country` has no boundary test. It is only covered by the valid baseline.
- Only `street` is tested for whitespace-only rejection.
- `phone` is valid when empty in the baseline. The tests don't say whether other fields allow empty values.
