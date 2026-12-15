---
source: src/infrastructure/utils/formatters.ts
source_sha256: ff47600b9aa515dd17166e883f4649c495da587cdcec5356163db7eb85f9274c
context_sha256: c78e8dbce6282ef3745874bd9aff027d90fac7d8f04b7305bc62c9b275a7c059
generated_at: 2026-12-14T10:02:46.574461+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/formatters.ts

## Purpose
Locale-bound display formatters. Each function binds the pure `formatXBase` helpers from `@guebbit/js-toolkit` (or `Intl` directly) to the app's active locale and a shared empty-value glyph, so call sites never restate either.

## Key elements
- `EMPTY_VALUE`: fallback glyph for empty or unavailable values. It resolves from `runtimeValue('APP_EMPTY_VALUE')`, then `VITE_APP_EMPTY_VALUE`, then `'—'`.
- `shortRef(id)`: the last 8 characters of an id, matching the `#ref` the backend writes in mail subjects.
- `formatText`, `formatFlag`: text and boolean-label wrappers that fall back to `EMPTY_VALUE`.
- Date and time formatters, all wrapping `formatDateTime` from the toolkit:
  - `formatDateTime`: date and time in the active locale.
  - `formatDate`: numeric date only.
  - `formatTime`: time of day with seconds.
  - `formatDeadline`: short month, 24-hour time (`h23`) and the reader's time zone name.
  - `formatDay`: a `YYYY-MM-DD` calendar day, numeric, read as UTC.
  - `formatUtcDate`: a date fixed as a UTC day, with the month in words, read as UTC.
- `formatCurrency(value, currency, format?)`: formats a decimal string as currency.
  - It shows exactly the decimal places the string carries.
  - It passes the exact string to `Intl.NumberFormat`, so no float rounding occurs.
  - It returns `EMPTY_VALUE` if `value` is not a decimal string.
  - It falls back to a plain number format if the currency code is not three letters.
- `formatPercent(rate)`: a fraction as a locale percentage, up to 2 fraction digits.
- `formatMegabytes(bytes)`: bytes rounded to whole `N MB`.
- `formatUptime(seconds)`: the toolkit's `formatDuration`, or `EMPTY_VALUE` when `seconds` is `undefined`.
- `formatCountry(code)`: a localized country name via `countryLabel`. It returns `''` for an absent code.
- `AddressLineParts` / `formatAddressLine(address)`: a one-line `Name, Street, Zip City, Country`. It returns `undefined` when the address is absent.

## Relationships
- `src/infrastructure/utils/money.ts`: supplies `isDecimal` and `decimalScale`, which `formatCurrency` uses to validate the amount and derive its fraction digits.
- `src/modules/notifications/store.ts`: no interaction is visible in this file. It is a graph neighbor, presumably as a consumer of these formatters.

## Notes
- `formatCurrency` deliberately has no default currency. Callers must pass the `currency` carried by the same resource as the amount.
- `formatDate` and `formatDateTime` use the browser's zone. Use `formatDay` or `formatUtcDate` for server-fixed calendar days, so the displayed day does not shift across UTC.
- Empty handling is not uniform:
  - Most formatters return `EMPTY_VALUE`.
  - `formatCountry` returns `''`.
  - `formatAddressLine` returns `undefined`.
- `getLocale()` returns `undefined` when there is no active locale, so `Intl` uses its own default. `formatCountry` falls back to `'en'` instead.
