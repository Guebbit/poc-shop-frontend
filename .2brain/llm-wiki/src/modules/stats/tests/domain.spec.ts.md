---
source: src/modules/stats/tests/domain.spec.ts
source_sha256: ea8643b90d17b3bb8a3e77ac3e630d31605aac936745313d42594d48211d2b51
context_sha256: f8eb809b17cc66816b94c7bb016dfe4aba1b89214ed65fe06f0df446b658c1a9
generated_at: 2026-12-14T12:53:10.906019+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/domain.spec.ts

## Purpose
Vitest unit tests for the stats domain rules: which reporting periods the API will accept, how the change figure is computed, CSV cell escaping, and the Mermaid chart text that a label must never be able to break out of. The domain code is pure functions with no DOM, so the tests need no setup.

## Key elements
- `LIMITS` — API ceilings used in the tests (`maxRangeDays: 731`, `maxBuckets: 400`).
- `TODAY` — a fixed date (2026-10-12) so presets resolve to known ranges.
- `CHART` — a `ChartModel` fixture with two series (a bar and a line), a `NaN` value, and a hostile label (`x"]; pie`).
- `periodProblem` tests:
  - A valid month is accepted.
  - An impossible date returns `'invalid'`.
  - A reversed range returns `'reversed'`.
  - A range of exactly 731 days passes, and one day more returns `'too-long'`.
  - A daily series over the bucket ceiling returns `'too-many-buckets'`.
  - Without limits, only the shape is checked.
- `bucketCount` and `autoInterval` tests:
  - Counts per interval: days, partial weeks at both ends, and every month touched.
  - Auto-picked interval: day, week or month depending on the range length.
- `presetPeriod` and `periodFromQuery` tests:
  - Presets end today and count today in the window. `this-year` starts on 1 January.
  - A valid URL period is used as given.
  - A missing, malformed or reversed period falls back to `last-30`.
  - An unknown interval becomes `'day'` but keeps the dates.
- `percentChange` and `isFlat` tests:
  - Change is a fraction of the previous figure.
  - It is `undefined` when the previous figure is 0.
  - A negative base is read against its size.
  - `isFlat` is true only for changes below 0.0005 (a twentieth of a percent).
- `escapeCsvCell` and `toCsv` tests:
  - Cells starting with `=`, `+`, `-`, `@`, tab or CR are neutralised with a leading `'`.
  - Amount-like text and negative numbers are left alone.
  - Cells with a comma, quote or line break are quoted.
  - `undefined` and `NaN` become an empty string.
  - `toCsv` joins rows with CRLF.
- `safeLabel` tests:
  - Letters of any script and plain punctuation are kept.
  - Quote, bracket, directive and HTML characters are stripped.
  - Labels are cut to 32 characters, ending in `…`.
- `xyChartSource`, `pieChartSource` and `chartTable` tests:
  - The XY chart starts with `xychart-beta`, has one statement per series, and rounds values to 2 decimals. `NaN` becomes 0.
  - A hostile label cannot add a line to the XY chart.
  - The pie chart uses the first series and drops slices that are not positive.
  - `chartTable` returns a header (the label column plus one column per series) and rows. It keeps raw values, including `NaN`, and the raw label.

## Relationships
Everything is imported from `../domain` (`src/modules/stats/domain/index.ts`). The functions under test live in these sibling modules:
- `period.ts` — period validation, interval and bucket logic.
- `figures.ts` — change figure.
- `csv.ts` — CSV escaping and output.
- `mermaid.ts` — label sanitising and Mermaid text.
- `chart.ts` — the `ChartModel` type and `chartTable`.

## Notes
- The 731-day boundary test relies on a leap day inside 2024-01-01 to 2025-12-31.
- The CSV tests treat text amounts like `'-12.50'` as safe, but treat `'-1+2'` as a formula.
