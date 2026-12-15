---
source: src/modules/cart/tests/empty-cart.spec.ts
source_sha256: 5980b1147fd34536f68eae9edee397aaafeb0106446ae30dd5eaf095ca5da6cd
context_sha256: 5608bf2b070895e56e35a2322414ae1247ed5f33b82c246983d6b6c04e7e1a02
generated_at: 2026-12-14T11:01:39.484546+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/empty-cart.spec.ts

## Purpose
Vitest unit tests for the `emptyCart` factory. They check that the known-empty cart left after a successful checkout has all counts zeroed, carries the given currency, and needs no shipping.

## Key elements
- **`emptyCart` describe block** with two tests:
  - *Carries the currency and zeroes every count*: calls `emptyCart('EUR', '0.00')` and expects the full shape with `toEqual`:
    - `items: []`
    - `summary` with `itemsCount` and `totalQuantity` of 0, `itemsTotal`, `shippingCost` and `totalPrice` all `'0.00'`, and `currency: 'EUR'`
    - `shipping: { required: false, options: [] }`
    - `checkoutable: false`
  - *Writes the zero it is given at every money field*: calls `emptyCart('JPY', '0')` and expects `itemsTotal`, `shippingCost` and `totalPrice` to all be `'0'`. This shows the zero string is passed through rather than hardcoded as `'0.00'`, so a zero-decimal currency like JPY stays consistent.

## Relationships
- Imports `emptyCart` from `../domain` (`src/modules/cart/domain/index.ts`), the barrel export, rather than from the implementation file.
- Tests the behavior of `src/modules/cart/domain/empty-cart.ts`, which the module doc comment names as its subject.

## Notes
- `emptyCart` takes two arguments: a currency code and a pre-formatted zero string. The caller chooses the zero's decimal format.
- The module doc comment at the top of the file describes `src/modules/cart/domain/empty-cart.ts`, the code under test, not the spec itself.
