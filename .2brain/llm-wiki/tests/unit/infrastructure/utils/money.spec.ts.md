---
source: tests/unit/infrastructure/utils/money.spec.ts
source_sha256: 569d8dfe2871da18f590977d0c87f66a30f8331515eec3f1324c05c1ed70f01b
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:51:19.354020+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/money.spec.ts

## Purpose
Vitest unit tests for `src/infrastructure/utils/money.ts`, which handles money as decimal text. Expected values are worked out by hand from the inputs (in minor units), not read back from the implementation. The tests pin down exact arithmetic with no float drift, scale handling, comparison, validation, and locale-aware parsing of typed amounts.

## Key elements
Each `describe` block covers one export of `@/infrastructure/utils/money`:
- **`decimalScale`**: counts decimal places (`'19.90'` → 2, `'1000'` → 0). Text that isn't money gives 0.
- **`toMinor` / `fromMinor`**: round-trip between decimal text and minor-unit integers (written as `1990n`-style literals in the tests), e.g. `'19.90'` ↔ `1990n` at scale 2. Includes negatives and a 16-digit value (`9007199254740993.01`) that a float would lose.
- **`multiplyDecimal`**: unit price × integer quantity, keeping the unit's scale (`'19.99' × 3 = '59.97'`).
- **`sumDecimals`**: exact addition, with the result written at the widest input scale. Handles signed amounts, and an empty list gives the bare `'0'`.
- **`compareDecimals`**: returns -1, 0 or 1. Values are compared numerically, so `'71'` equals `'71.00'`.
- **`zeroDecimal`**: zero at a given scale (`'0'`, `'0.00'`, `'0.000'`).
- **`padDecimal`**: pads text up to a scale. Over-scale input and non-decimal text are returned unchanged.
- **`isDecimal`, `NON_NEGATIVE_DECIMAL`, `boundOf`**:
  - `isDecimal` accepts a signed plain decimal only. Exponents, commas and the empty string are rejected.
  - `NON_NEGATIVE_DECIMAL` is a regex that rejects negatives.
  - `boundOf` trims its input and returns `undefined` for blank, non-decimal or negative values.
- **`normalizeAmount(typed, locale)`**: converts viewer-formatted input to plain decimal text.
  - `'it'` uses `,` as the decimal separator and `.` for thousands.
  - `'en'` uses `.` as the decimal separator and `,` for thousands.
  - Surrounding whitespace is trimmed.
  - Garbage input is not rejected by the function itself. The tests check that `NON_NEGATIVE_DECIMAL` fails on the result.
  - `boundOf` accepts an optional locale argument, so a filter typed in the viewer format is accepted. Input in the other locale's format is dropped.

## Relationships
The file imports only from `@/infrastructure/utils/money`, the module under test. It has no other graph neighbors.

## Notes
- `padDecimal` deliberately leaves over-scale amounts such as `'12.505'` at scale 2 as typed, so the server can refuse them.
- In `normalizeAmount`, an ambiguous `'1.234'` under `'it'` reads as `1234`, because `.` is the thousands separator there.
