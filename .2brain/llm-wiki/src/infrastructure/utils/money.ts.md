---
source: src/infrastructure/utils/money.ts
source_sha256: c81dfae173d5039e143492c1bf3fb9af267480642db0d7fac1a82057876a903d
context_sha256: 6b942bad9700bdd32e8deff064b58ce7110927fd01badf44fdd23a24d2708a1f
generated_at: 2026-12-19T11:05:28.234004+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/money.ts

## Purpose
Pure helpers for money amounts as the API sends them: decimal strings written at the currency's own scale (`"19.90"`, JPY `"1000"`, KWD `"1.500"`). Because the text carries its scale, the client needs no currency table. Arithmetic runs on whole minor units in `BigInt` and is written back at the same scale, so no float touches an amount. No Vue dependency.

## Key elements
- `NON_NEGATIVE_DECIMAL`: exported regex for digits with an optional fraction.
- `isDecimal(text)`: whether text is a plain decimal (optional minus, digits, optional fraction).
- `decimalScale(text)`: number of fraction digits; `0` for non-decimals.
- `toMinor(text)` / `fromMinor(minor, scale)`: convert between a decimal string and a `bigint` of minor units. `toMinor` returns `0n` for non-decimals.
- `sumDecimals(amounts)`: exact sum at the widest input scale; `"0"` for an empty list.
- `multiplyDecimal(amount, quantity)`: exact product at the amount's own scale.
- `compareDecimals(a, b)`: compares by value, returning -1, 0 or 1 (`"71"` equals `"71.00"`).
- `zeroDecimal(scale)`: zero written at a scale.
- `padDecimal(text, scale)`: pads typed text to the currency's scale (`"12.5"` becomes `"12.50"`). It returns the text unchanged if it is not a decimal or has more places than `scale`, so the server's refusal reaches the user.
- `normalizeAmount(text, locale?)`: reads a typed amount in the viewer's locale format back into a plain API decimal. It uses `Intl.NumberFormat.formatToParts` to find the group and decimal marks.
- `boundOf(text, locale?)`: turns a filter field into a non-negative plain decimal, or `undefined` if blank or invalid. It does not pad.

## Relationships
`src/infrastructure/utils/formatters.ts` is a graph neighbor. This file does not import it, and no interaction is visible in this file's code.

## Notes
- `normalizeAmount` is strict about group marks: a group mark must be followed by exactly three digits. Italian `41.50` and English `41,50` are therefore refused rather than misread.
- A refusal is the trimmed input with `?` appended. That never matches the decimal pattern, so the field shows its normal invalid-amount message and nothing is sent.
- If the input has more than one decimal mark, it is also refused. Input that is otherwise unparseable comes back trimmed but unchanged.
- `toMinor` returns `0n` for invalid text, so callers that need to detect bad input should check `isDecimal` first.
- `sumDecimals`, `multiplyDecimal` and `compareDecimals` take the scale from the text. `multiplyDecimal` passes `quantity` straight to `BigInt`, which throws for non-integers.
