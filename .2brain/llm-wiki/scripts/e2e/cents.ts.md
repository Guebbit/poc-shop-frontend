---
source: scripts/e2e/cents.ts
source_sha256: 159c413918b7473cf6494aacd9c8c555f3f82a3f474d4eb3522992fbc8cdc042
context_sha256: e12b01f693c73ffccdc38f973c02f3addb7f04704f0b2d5f023205d89acd16ee
generated_at: 2026-12-14T09:34:57.336216+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/cents.ts

## Purpose
Turns the text of a money element into an integer count of cents, whatever the locale formatting. This lets end-to-end tests compare amounts without caring how they are spelled (`€1,234.50` vs `1.234,50 €`). It is pure and lives outside `tests/support/e2e/` on purpose, so the unit suite can test it without a browser (the same split `mail-message.ts` makes).

## Key elements
- `cents(text: string): number` strips every non-digit character and reads the remaining digits as an integer. It throws an `Error` of the form `cents(): no amount in "<text>"` when the text has no digit.
- `sumCents(texts: readonly string[]): number` adds up `cents()` of each text. It throws if any text has no digit.

## Relationships
- The journey specs under `tests/e2e/specs/journeys/` are its consumers: `cu1-first-purchase`, `cu10-digital-product-alone-and-mixed`, `cu16-a-whole-purchase-in-italian`, `cu17-the-cart-does-the-maths`, `cu22-my-returns-page`, `cu5-price-moves-while-in-cart`, `n1-withdraw-before-dispatch`, `vi1-browse-the-catalogue` and `vi5-a-guest-cart-shrinks`.
- `tests/support/e2e/steps.ts` is also linked to this file in the dependency graph.
- `tests/unit/scripts/e2e/cents.spec.ts` is the unit test that pins its behavior.

## Notes
- It assumes every currency has exactly two decimals, so the digits are read as cents with no decimal handling. A currency with a different number of decimals would give wrong results.
- Every digit is kept, so a minus sign, thousands separators and currency symbols are all dropped. Negative amounts come out positive.
- Text containing digits that are not part of the amount, such as a quantity, would be folded into the result.
