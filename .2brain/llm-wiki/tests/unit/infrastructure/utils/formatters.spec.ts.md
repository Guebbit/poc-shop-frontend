---
source: tests/unit/infrastructure/utils/formatters.spec.ts
source_sha256: fade1356bbbedd9e92a13bacfda8992de89e1a421bdaf4032aaed8225f9d10b1
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:50:36.578412+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/formatters.spec.ts

## Purpose
Vitest unit tests for the display formatters in `@/infrastructure/utils/formatters`. The file was written after a first mutation-testing run scored that module 0% because nothing in the suite exercised it. The formatters are used by every detail page, and each has a fallback branch that only appears when data is missing, which manual clicking rarely reaches.

## Key elements
- **`pretendBrowserZone(zone)`**: local helper that makes dates read in a given IANA zone. It spies on `Intl.DateTimeFormat` and `Date.prototype.toLocaleString` and injects `timeZone` unless the caller passes one. It does this instead of setting `process.env.TZ`, because Stryker runs Vitest in worker threads, where `process.env` is a copy and the zone never changes.
- **`formatText`**: returns the text unchanged. It returns `EMPTY_VALUE` for undefined, null, empty or whitespace-only input. Surrounding whitespace on non-blank text is preserved.
- **`formatDateTime` / `formatDate`**: localized output containing the year. `formatDate` must drop the time portion. Both fall back to `EMPTY_VALUE` for undefined, null or `''`.
- **`formatUtcDate`**: prints the UTC calendar day regardless of browser zone (tested with Pacific/Auckland). The month is printed in words with no time of day.
- **`formatDeadline`**: tested for a UTC-midnight input. In America/New_York it prints "May 4", "20:00" and a zone label (EDT or GMT-4). In Pacific/Auckland it prints "May 5" and "12:00". With the `it` locale the month is a word matching `mag`.
- **`formatCurrency(amount, code, options?)`**: takes a string amount.
  - It covers the EUR and USD symbols, explicit Intl options, and a plain-number fallback for invalid or empty currency codes.
  - It returns `EMPTY_VALUE` for non-string input, but formats `'0.00'`.
  - Decimal places come from the text itself: JPY has none, KWD and IQD keep three, and HUF and IDR keep two, where Intl's own table would drop them.
  - It does not lose precision on amounts a float cannot hold (`'9007199254740993.01'`).
- **`formatPercent`**: takes a rate as a fraction. `0.22` gives "22%", and `0.055` shows `5.5%` rather than being rounded to "6%". Non-numbers give `EMPTY_VALUE`, and `0` is formatted.
- **`formatTime`**: time of day only, with no year. Undefined and null fall back.
- **`formatMegabytes`**: bytes to `"N MB"`. It rounds rather than truncates, renders `0` as `'0 MB'`, and falls back for undefined and null.
- **`formatFlag(value, trueLabel, falseLabel)`**: picks a label. Undefined and null give `EMPTY_VALUE`, not the false label.
- **`formatUptime`**: seconds to `'5m'`, `'0m'` or `'2h 5m'`. Undefined falls back.
- Also imported: `formatDay`, `formatAddressLine`, `formatCountry`, `EMPTY_VALUE`. The visible part of the file does not show their tests.

## Relationships
- Tests `@/infrastructure/utils/formatters`.
- Uses `loadLocale` from `@/i18n` to switch to `it` and back to `en`, so deadline month names can be checked in a non-English locale.

## Notes
- Zone-sensitive tests call `pretendBrowserZone`, which uses `vi.spyOn`. Nothing in the visible part of the file restores the spies, so restoration probably depends on the Vitest config. The imports include `afterEach` and `beforeEach`, which may be used further down.
- The locale test restores `en` in a `finally` block so a failure does not leak the Italian locale into other tests.
- Currency and percent assertions use regexes such as `[,.]` that tolerate locale-dependent separators.
- Several tests check that `0` is rendered rather than treated as missing, in `formatCurrency`, `formatPercent`, `formatMegabytes` and `formatUptime`.
