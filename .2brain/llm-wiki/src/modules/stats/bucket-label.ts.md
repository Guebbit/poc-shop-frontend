---
source: src/modules/stats/bucket-label.ts
source_sha256: dce069f0e6ef761288c0d6e13c8ca8c477bf15189f05ccdcff4c4999653fe7de
context_sha256: ffe7d9f37aca0b41a1559adeb8ed4a1e19927f699891d7d6d2475b7be9e5e71d
generated_at: 2026-12-19T11:45:40.116881+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/bucket-label.ts

## Purpose
Formats a stats bucket's start instant as a short chart-axis label. It reads the instant in the shop's own IANA time zone rather than the browser's. A bucket starts at the shop's local midnight, stored as a UTC instant, so a viewer in a different zone would otherwise see the previous evening's date.

## Key elements
- `formatBucketStart(value, timeZone, interval)`: the file's only export.
  - `value`: the bucket's first instant, as an ISO 8601 string.
  - `timeZone`: the shop's IANA zone, taken from the stats answer's `period`.
  - `interval`: a `StatsInterval`.
  - It wraps `formatDateTime` from `@guebbit/js-toolkit`.
  - For `'month'` it produces month and year, e.g. `Oct 2026`.
  - For any other interval it produces day and short month, e.g. `Oct 12`.
  - It returns `EMPTY_VALUE` when the value can't be formatted.

## Relationships
- Imports `getCurrentLocale` from `@/i18n`. The label uses the app's current locale, or the toolkit default if none is set.
- Imports `EMPTY_VALUE`, the placeholder glyph for empty values, and the `StatsInterval` type from `@types`.
- Its graph neighbors are `src/modules/stats/components/SalesSection.vue` and `src/modules/stats/views/StatsProductSales.vue`, plus `src/modules/stats/tests/bucket-label.spec.ts`. The neighbor list marks them as related via the dependency graph, but this file doesn't show how they use it. The spec file is presumably its test.

## Notes
- The shop's time zone is passed as `Intl.DateTimeFormat`'s `timeZone` option, so the instant is read as that zone's wall clock.
- The locale is resolved on each call via `getCurrentLocale() || undefined`. An empty locale falls back to the toolkit/`Intl` default.
