---
source: tests/unit/scripts/e2e/cents.spec.ts
source_sha256: 8e89b44bb05388d32831838b182484442951abacf8059032ffe896446b538032
context_sha256: 991577148e10a154833734390fe863495370d71605c5e30729a4146e87752570
generated_at: 2026-12-14T14:58:48.554209+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/cents.spec.ts

## Purpose
Vitest unit tests for `scripts/e2e/cents.ts`, which reads a money amount off a screen as an integer number of cents so that amounts can be compared regardless of how each locale formats them.

## Key elements
- `describe('cents')`: a table-driven (`it.each`) test that checks `cents()` on these inputs:
  - `'€85.00'` → 8500
  - `'85,00 €'` → 8500
  - `'€1,234.50'` → 123450
  - `'1.234,50 €'` → 123450
  - `'Shipping Standard — €5.00'` → 500
- A test that `cents('free')` throws an error containing `no amount in "free"`, so the message names the unreadable text.
- `describe('sumCents')` tests:
  - Mixed spellings are added: `['€71.00', '9,00 €']` → 8000.
  - An empty list gives 0.
  - A list containing a text with no amount (`['€1.00', 'n/a']`) throws an error containing `no amount`. Such a text is not counted as zero.

## Relationships
- Imports `cents` and `sumCents` from `scripts/e2e/cents.ts`, the only module under test, via a relative path (`../../../../scripts/e2e/cents`).
- Uses `describe`, `expect` and `it` from `vitest`.

## Notes
- The cases cover both decimal-point and decimal-comma locales, with the currency symbol before or after the number. They also cover amounts embedded in surrounding text, such as the shipping label.
- Failure is deliberate: input with no digit throws, in both `cents` and `sumCents`, rather than returning 0.
