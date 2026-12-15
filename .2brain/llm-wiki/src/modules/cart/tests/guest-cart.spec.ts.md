---
source: src/modules/cart/tests/guest-cart.spec.ts
source_sha256: 47c99945c169bec4823fd00cac21cbda18096227a668ef06bac1b2718a3817e3
context_sha256: 859445dabb0ef2f5f1e9f143e67ac13713c613095eaba2dc0e81a43b846aec77
generated_at: 2026-12-14T11:03:15.890314+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/guest-cart.spec.ts

## Purpose
Vitest unit tests for the guest cart's pure domain rules: adding to a line, the two caps that mirror the server's merge call, quantity clamping, subtracting already-sent lines, and defensively parsing untrusted stored data.

## Key elements
- **`FULL`**: fixture holding `MAX_GUEST_LINES` distinct one-unit lines (`p0`, `p1`, …), used to test the full-cart cases.
- **`the caps`**: asserts `MAX_GUEST_LINES` and `MAX_GUEST_LINE_QUANTITY` equal `mergeCartBodyLinesMax` and `mergeCartBodyLinesItemQuantityMax` from the generated `@api/schemas` contract.
- **`addGuestLine`**:
  - starts a new line, or sums into an existing one (like `POST /cart/items`);
  - caps a line at the max quantity;
  - returns `undefined` for a new product when the cart is full, but still grows an existing line in a full cart;
  - does not mutate its input.
- **`setGuestLineQuantity`**:
  - sets exactly one line;
  - clamps to a minimum of 1 (zero and negatives do not remove) and a maximum of the line cap;
  - floors fractions (2.9 → 2);
  - leaves the cart unchanged for an unknown product.
- **`removeGuestLines`**: drops the named products, keeps the order of the rest, and is a no-op for absent ids.
- **`subtractGuestLines`**:
  - removes sent quantities from the cart;
  - drops lines that were fully sent or lowered below what was sent;
  - keeps units added after sending and lines never sent;
  - does not mutate its input;
  - sending nothing changes nothing.
- **`guestCartQuantity`**: sums units across lines (not the line count), and is 0 for an empty cart.
- **`parseGuestCart`**:
  - returns the saved lines as-is when valid;
  - returns `[]` for any non-array input;
  - drops malformed lines individually and keeps the valid ones;
  - accepts a quantity equal to the max and rejects one above it;
  - accepts a 64-character product id;
  - merges duplicate product ids by summing;
  - truncates to `MAX_GUEST_LINES`.

## Relationships
- Imports the constants, functions and the `GuestCartLine` type from `../domain` (the barrel `src/modules/cart/domain/index.ts`), which exposes the implementation in `src/modules/cart/domain/guest-cart.ts`. This spec covers that module's behavior.
- Also imports the generated limits from `@api/schemas` to keep the local caps in sync with the merge-cart contract.

## Notes
- `parseGuestCart` rejects bad product ids (an empty id, `'bad id!'`, or one longer than 64 characters), non-integer or non-positive quantities, and string quantities.
- The tests do not state the exact id pattern beyond these examples.
- `setGuestLineQuantity` clamps rather than removing; removal goes through `removeGuestLines`.
