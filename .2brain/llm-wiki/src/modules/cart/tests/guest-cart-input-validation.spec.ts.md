---
source: src/modules/cart/tests/guest-cart-input-validation.spec.ts
source_sha256: ec52621b881d1e2b7e5df5041677f1c5ad5bd0739332bd7c5e8bb7e208d5d520
context_sha256: 0528c40d2780af4b521f784c7b6ac6a59a2d6150107f679ddb8cc30a44b4abfc
generated_at: 2026-12-19T11:23:00.986958+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/guest-cart-input-validation.spec.ts

## Purpose
Property-based tests (vitest + fast-check) checking that the guest cart's quantity rules hold for every number a caller could pass, including `NaN`, `±Infinity`, `0` and `-0`. They verify that `set` keeps a line within range, that `add` ignores invalid quantities, and that no line is written that the next read would silently drop.

## Key elements
- `RUN`: shared fast-check options with a fixed seed (`20_261_004`) and `endOnFailure: true`, so runs are reproducible and stop at the first failure.
- `afterEach`: clears `localStorage` between tests.
- `anyNumber()`: arbitrary mixing `fc.double()` with an explicit set of special values (`NaN`, `Infinity`, `-Infinity`, `0`, `-0`). The default generator reaches `NaN` too rarely.
- Three properties in the `describe` block "a quantity that is not a sensible number":
  1. `setGuestLineQuantity` on a cart with `{ productId: 'p', quantity: 3 }` always leaves a line whose quantity is between 1 and `MAX_GUEST_LINE_QUANTITY`.
  2. Writing the result of `setGuestLineQuantity` with any number and reading it back with `readGuestCart()` still yields exactly one line.
  3. `addGuestLine([], 'p', quantity)` (falling back to `[]` if it returns nullish), written and then read back, round-trips unchanged.

## Relationships
- `src/modules/cart/domain/index.ts` (the `../domain` import, which exposes the domain from `src/modules/cart/domain/guest-cart.ts`): supplies `MAX_GUEST_LINE_QUANTITY`, `addGuestLine` and `setGuestLineQuantity`, the pure functions under test.
- `src/modules/cart/guest-cart-storage.ts`: supplies `writeGuestCart` and `readGuestCart`, which persist to and load from `localStorage`. They are used to confirm that domain output survives a storage round trip.

## Notes
- The tests depend on a `localStorage` environment (e.g. jsdom), which is why it is cleared after each test.
- `addGuestLine` appears to return a nullish value when it rejects a quantity, since the test uses `?? []`.
- The module doc says `set` keeps the existing quantity for `NaN`. Property 1 only asserts the 1..max range, not that specific behavior.
