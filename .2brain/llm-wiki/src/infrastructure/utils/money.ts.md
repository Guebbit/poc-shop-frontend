---
source: src/infrastructure/utils/money.ts
source_sha256: c81dfae173d5039e143492c1bf3fb9af267480642db0d7fac1a82057876a903d
context_sha256: 30d6d9e742392cde83da0f11f5480dc55ff805d7120341a184dd007a8a52ab83
generated_at: 2026-12-14T10:03:38.467166+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/money.ts

## Purpose
Pure, Vue-free helpers for money as the API sends it: decimal strings written at the currency's own scale (`"19.90"`, JPY `"1000"`, KWD `"1.500"`). Because the string carries its scale, the client needs no currency table. Arithmetic runs on whole minor units in `BigInt` and is written back at the same scale, so no float ever touches an amount.

## Key elements
- `NON_NEGATIVE_DECIMAL` – regex for digits with an optional fraction (no sign).
- `isDecimal(text)` – whether text is a plain decimal, with optional minus and fraction.
- `decimalScale(text)` – the number of fraction digits; 0 for non-decimals.
- `toMinor(text)` / `fromMinor(minor, scale)` – convert between a decimal string and a `bigint` of minor units. `toMinor` returns `0n` for non-decimals. `fromMinor` zero-pads, e.g. `fromMinor(5n, 3)` gives `"0.005"`.
- `sumDecimals(amounts)` – exact sum at the widest input scale; `"0"` for an empty list.
- `multiplyDecimal(amount, quantity)` – amount times a whole count, at the amount's own scale.
- `compareDecimals(a, b)` – compares by value, returning -1, 0 or 1 (`"71"` equals `"71.00"`).
- `zeroDecimal(scale)` – zero written at a scale.
- `padDecimal(text, scale)` – pads typed input to the currency's places (`"12.5"` becomes `"12.50"`). It returns the text unchanged if it is not a decimal or has more places than `scale`, so the server's refusal reaches the user.
- `normalizeAmount(text, locale?)` – converts a locale-formatted typed amount (e.g. Italian `"1.234,50"`) into the plain API decimal. It takes the group and decimal marks from `Intl.NumberFormat(...).formatToParts`.
- `boundOf(text, locale?)` – turns a filter box into a non-negative plain decimal, or `undefined`. It does not pad, because a filter has no single currency.

## Relationships
The supplied content shows no imports or references to `src/infrastructure/utils/formatters.ts` or `src/modules/cart/idempotent-calls.ts`. The file is self-contained, with no imports. Both neighbors are related to it only through the dependency graph. Its doc comments mention a line's unit price times its quantity (`multiplyDecimal`) and `GET /shop`'s `minorUnits` as the scale source (`padDecimal`).

## Notes
- Non-decimal input never throws in the minor-unit helpers. `toMinor` returns `0n` and `decimalScale` returns 0.
- `normalizeAmount` refuses cross-locale spellings by returning the trimmed input with `?` appended. This never matches the decimal patterns, so the field shows its invalid-amount message and nothing is sent. A group mark must be followed by exactly three digits, so Italian `41.50` and English `41,50` both fail.
- `normalizeAmount` probes the locale with `1_234_567.5` so that locales which group only from five digits still show a group mark.
- `multiplyDecimal` calls `BigInt(quantity)`, which throws a `RangeError` for a non-integer `quantity`.
- `sumDecimals`, `compareDecimals` and `padDecimal` align operands to the larger scale through the private `toMinorAt` helper.
