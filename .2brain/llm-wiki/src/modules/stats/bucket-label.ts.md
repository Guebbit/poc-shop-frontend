---
source: src/modules/stats/bucket-label.ts
generated_at: 2026-12-14T12:49:00.381248+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/bucket-label.ts

## Purpose
Formats a stats bucket's start instant as a short chart-axis label. It binds the generic `formatDateTime` helper from `@guebbit/js-toolkit` to the app's current locale and its empty-value glyph. Labels are read in the shop's own time zone, not the browser's. A bucket starts at the shop's local midnight, expressed as a UTC instant. In the browser's zone, a 00:00 Rome bucket would otherwise show as the previous evening for a viewer in London.

## Key elements
- `formatBucketStart(value, timeZone, interval)`: the only export.
  - `value`: the bucket's first instant, as an ISO 8601 string.
  - `timeZone`: the shop's IANA zone, taken from the stats answer's `period`.
  - `interval`: a `StatsInterval`. `'month'` gives month and year (e.g. `Oct 2026`). Any other value gives day and short month (e.g. `Oct 12`).
  - Returns the label, or `EMPTY_VALUE` when the value can't be formatted.

## Relationships
- `src/modules/stats/components/SalesSection.vue` and `src/modules/stats/views/StatsProductSales.vue` are graph neighbors of this file, so they are probably where the labels are used. This file's content doesn't show how they call it.
- `src/modules/stats/tests/bucket-label.spec.ts` is the spec for this module.

## Notes
- The locale is read with `getCurrentLocale()` on each call, and a falsy result becomes `undefined`, which leaves the choice to the formatting layer. Labels are not memoized.
- The `timeZone` option is passed through the `format` options, so `Intl.DateTimeFormat` reads the instant as that zone's wall clock.
- External dependencies are `formatDateTime` from `@guebbit/js-toolkit`, `getCurrentLocale` from `@/i18n`, `EMPTY_VALUE` from `@/infrastructure/utils/formatters.ts`, and the `StatsInterval` type from `@types`.
