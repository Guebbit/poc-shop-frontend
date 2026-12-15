---
source: src/modules/cart/tests/guest-cart-input-validation.spec.ts
generated_at: 2026-12-14T11:01:57.433141+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/guest-cart-input-validation.spec.ts

## Purpose
Property-based tests (vitest + fast-check) that check the guest cart's quantity rules against any number a caller could pass, including `NaN`, `±Infinity`, `0` and `-0`. They verify that `set` keeps a line within range, that `add` ignores invalid quantities, and that no line is written that the next read would silently drop.

## Key elements
- `RUN`: shared fast-check options, with a fixed seed (`20_261_004`) and `endOnFailure: true`. Every `fc.assert` in the file uses it.
- `afterEach`: clears `localStorage` so tests don't leak state into each other.
- `anyNumber()`: a generator that combines `fc.double()` with explicit `NaN`, `Infinity`, `-Infinity`, `0` and `-0`, because the default generator rarely produces `NaN`.
- Test 1: `setGuestLineQuantity` on a one-line cart (`p`, quantity 3) always leaves a quantity between 1 and `MAX_GUEST_LINE_QUANTITY` inclusive.
- Test 2: after `writeGuestCart(setGuestLineQuantity(...))`, `readGuestCart()` still returns exactly one line.
- Test 3: `addGuestLine([], 'p', quantity) ?? []`, once written, is read back unchanged (`toEqual`). The `?? []` means `addGuestLine` may return a nullish value for an invalid quantity, and the test accepts that.

## Relationships
- `src/modules/cart/domain/index.ts`: imported via `../domain`. It supplies `MAX_GUEST_LINE_QUANTITY`, `addGuestLine` and `setGuestLineQuantity`, the functions under test.
- `src/modules/cart/domain/guest-cart.ts`: the domain module that sits behind `domain/index.ts`. The test does not import it directly.
- `src/modules/cart/guest-cart-storage.ts`: supplies `readGuestCart` and `writeGuestCart`. The tests use them for a write/read round trip, which checks that the domain functions never produce lines the storage layer would drop on read.

## Notes
- The module doc says `set` keeps the existing quantity when given `NaN`, and `add` ignores anything that isn't a whole number from 1. Only the range, round-trip and read-back properties are asserted here, not those specific outcomes.
- The tests rely on a `localStorage` global, so they need a browser-like test environment such as jsdom.
