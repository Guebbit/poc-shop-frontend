---
source: src/modules/cart/tests/expected-total.spec.ts
source_sha256: 5ee30dbf2774478e88c4603f0d6d5e2cc572c4bc88c92729b404dde9c2d46103
context_sha256: f30f0dc728d91832ce4b14552feeb6658eaf6ba7c344a6d0cfecc355c5ccc3f4
generated_at: 2026-12-14T11:01:46.029922+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/expected-total.spec.ts

## Purpose
Vitest unit tests for `checkoutFingerprint`, the checkout attempt's fingerprint that holds the total the checkout names. The function is pure, so the tests need no component mount and no store. They check that the fingerprint changes when the shown total, the cart lines, or the shipping method change.

## Key elements
- `cart`: a stub `CartResponse` (`items: []`, `shipping: {}`), built with `asStub`.
- `at(amount)`: helper that calls `checkoutFingerprint` with `{ expectedTotal: { amount, currency: 'EUR' } }` and the stub cart. It returns the fingerprint for a given shown total.
- Test: **differs when only the shown total differs**. `'19.98'` and `'24.50'` give different fingerprints, and the same amount gives the same fingerprint.
- Test: **bare checkout**. `checkoutFingerprint(undefined, undefined)` parses as JSON to `{ body: null, lines: [] }`. It has no `shipping` key.
- Test: **lists lines and shipping**. A cart with `[{ productId: 'p1', quantity: 2 }]` and `shipping.selected = 'standard'` parses to `{ body: null, lines: [['p1', 2]], shipping: 'standard' }`.
- Test: **differs on line or shipping method**. With the body undefined, changing the quantity or the selected shipping method (`pickup` vs `standard`) changes the fingerprint.

## Relationships
- `src/modules/cart/domain/checkout-attempt.ts`: defines the fingerprint logic under test. The file header names it as the subject.
- `src/modules/cart/domain/index.ts`: the import path used for `checkoutFingerprint` (`'../domain'`).
- `tests/support/stub.ts`: supplies `asStub`, which builds partial `CartResponse` objects. It is imported by relative path with a `.ts` extension.
- `@types`: supplies the `CartResponse` type. It is a type-only import.

## Notes
- The fingerprint is a JSON string. The tests parse it to check its shape, with keys `body`, `lines` (pairs of `[productId, quantity]`) and `shipping`.
- With no shipping method selected, the `shipping` key is absent from the output.
- The "differs" tests compare only the fingerprint strings. They don't assert the exact JSON for those cases.
