---
source: src/modules/stats/tests/domain.spec.ts
source_sha256: d3f1d12f0ee899f19fbdc5b5407e64a1d49a436b2b8ae672053554bb7826f81a
context_sha256: f8eb809b17cc66816b94c7bb016dfe4aba1b89214ed65fe06f0df446b658c1a9
generated_at: 2026-12-19T11:47:00.223645+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/domain.spec.ts

## Purpose
Vitest unit tests for the stats domain layer: which periods the API will accept, the change figure, CSV escaping, and the Mermaid text generated from chart data. The tests cover pure functions only (no DOM) and pin the rules the module relies on, including defences against CSV formula injection and Mermaid label injection.

## Key elements
- **`LIMITS` / `TODAY`**: test constants. `LIMITS` is `{ maxRangeDays: 731, maxBuckets: 400 }`, the API ceilings. `TODAY` is `'2026-10-12'`, a fixed date that keeps presets deterministic.
- **`CHART`**: a `ChartModel` fixture with a bar series and a line series. It includes a `NaN` value, a hostile label (`x"]; pie`) and a title containing quotes.
- **`periodProblem`**: tests cover these results.
  - A valid range gives `undefined`.
  - Impossible dates give `'invalid'`.
  - A reversed range gives `'reversed'`.
  - A range over the day limit gives `'too-long'`.
  - A series with too many buckets gives `'too-many-buckets'`.
  - Without `LIMITS`, only the shape is checked.
  - A range of exactly 731 days is accepted, and one day more is refused.
- **`bucketCount`**: counts days, partial weeks at both ends, and every month touched.
- **`autoInterval`**: picks `day`, `week` or `month` by range length (table-driven).
- **`presetPeriod`**: `last-7`, `last-90` and `this-year` end on the supplied day and count it in the window. The tests include the 1 January edge case, which gives a one-day period.
- **`periodFromQuery`**: accepts a valid URL period. It falls back to the `last-30` preset for a missing, malformed or reversed one. It keeps the days but defaults the interval to `day` when the interval is unknown.
- **`percentChange` / `isFlat`**: `percentChange` returns a fraction, `undefined` when the previous figure is 0, and reads a negative base against its size. `isFlat` is true only below 0.0005, a twentieth of a percent.
- **`escapeCsvCell` / `toCsv`**: formula starts (`= + - @ \t \r`) are prefixed with `'`. Numeric text and numbers, including negative ones, are left alone. Cells with a comma, a quote or a line break are quoted. `undefined` and `NaN` become empty. `toCsv` joins rows with CRLF.
- **`safeLabel`**: keeps letters of any script, digits and plain punctuation. It strips characters that could break out of Mermaid syntax and truncates long labels to 32 characters with `…`.
- **`xyChartSource` / `pieChartSource`**: `xyChartSource` emits `xychart-beta` with a single `x-axis` line and one statement per series in order, with `NaN` written as 0 and values rounded to two decimals. `pieChartSource` uses the first series and drops slices that are not positive.
- **`chartTable`**: returns the header (label column plus series names) and the rows. Raw labels and `NaN` values are kept unsanitised.

## Relationships
Everything is imported from the `../domain` barrel (`src/modules/stats/domain/index.ts`), plus the `ChartModel` type.
- `period.ts`: `periodProblem`, `bucketCount`, `autoInterval`, `presetPeriod`, `periodFromQuery`.
- `figures.ts`: `percentChange`, `isFlat`.
- `csv.ts`: `escapeCsvCell`, `toCsv`.
- `mermaid.ts`: `safeLabel`, `xyChartSource`, `pieChartSource`.
- `chart.ts`: `chartTable` and the `ChartModel` type.

The assignment of functions to files follows the graph neighbours and the topics of the tests. The spec itself does not name the source files.

## Notes
- Passing `LIMITS` to `periodProblem` is what enables the range and bucket checks. Without it, only the date shape and ordering are validated.
- `safeLabel` is tested against injection attempts such as `"]`, `%%{init}`, `<img onerror>` and backslashes. `xyChartSource` is also tested to confirm that a hostile label cannot add a line to the output (the result is exactly 6 lines).
- `escapeCsvCell` treats text such as `'-12.50'` as an amount and leaves it unescaped, whereas `'-1+2'` is neutralised.
