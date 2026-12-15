---
source: src/modules/stats/domain/period.ts
source_sha256: 9472d533b00271ff026cbd1e61f872505283a11bf6689e708dea5d14cae14c02
context_sha256: bdaf74103205fe069549f06334ac612f5276cd443d1bc3ad168fcfcdc6d98819
generated_at: 2026-12-14T12:51:45.075316+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/domain/period.ts

## Purpose
Defines the "period" a stats page asks about: a first day, a last day and a bucket interval. It also holds the validation rules the API enforces, so the form can reject a bad period before a request is sent. The API's ceilings (`StatsLimits`) are passed in as arguments and none is stored here. All functions are pure, and "today" is always injected as a `Date`.

## Key elements
- `StatsPeriodChoice`: the `{ from, to, interval }` shape. `from` and `to` are inclusive `YYYY-MM-DD` strings.
- `PeriodProblem`: the failure keys `'invalid' | 'reversed' | 'too-long' | 'too-many-buckets'`. The form translates them.
- `PeriodPreset` and `PERIOD_PRESETS`: the quick choices `last-7`, `last-30`, `last-90` and `this-year`, in button order.
- `bucketCount(from, to, interval)`: how many buckets a range produces.
  - `day` returns the number of days.
  - `week` returns `ceil(days / 7) + 1`, an upper bound because weeks start on Monday.
  - `month` counts every calendar month the range touches.
- `autoInterval(from, to)`: picks `day` for ranges up to 31 days, `week` up to 183 days, and `month` beyond that.
- `periodProblem(period, limits?)`: returns the first problem found, or `undefined`.
  - It returns `'invalid'` if either date is not a calendar day.
  - It returns `'reversed'` if the range has fewer than 1 day.
  - Without `limits` it stops there.
  - With `limits` it also checks `maxRangeDays` (`'too-long'`) and `maxBuckets` (`'too-many-buckets'`).
- `presetPeriod(preset, today)`: builds a period that ends today, with the interval from `autoInterval`. `this-year` starts on 1 January of the current year. The other presets start `n - 1` days back.
- `periodFromQuery(query, today)`: reads `from`, `to` and `interval` from `route.query`. It returns the candidate if it passes `periodProblem`, and otherwise the `last-30` preset.

## Relationships
- Imports `daysInRange`, `isCalendarDay`, `toCalendarDay` and `addCalendarDays` from `src/modules/stats/domain/calendar.ts`, which supplies the date arithmetic.
- Imports `StatsInterval` from `src/modules/stats/domain/enums.ts` and `StatsLimits` from `@types`.
- `src/modules/stats/domain/index.ts` is the module's domain barrel and sits alongside this file.
- The store (`src/modules/stats/store.ts`) keeps the last `limits` the API returned, and callers pass those limits into `periodProblem`.
- `src/modules/stats/components/StatsPeriodForm.vue` is the form that uses these rules and presets. The dashboard and product-sales views (`src/modules/stats/views/StatsDashboard.vue`, `src/modules/stats/views/StatsProductSales.vue`) and `src/modules/stats/components/ProductsSection.vue` work with periods. The dashboard-to-product link carries the period in the URL query, which `periodFromQuery` reads back.
- `src/modules/stats/tests/domain.spec.ts` and `src/modules/stats/tests/stats-period-form.spec.ts` cover this logic and the form.

## Notes
- `periodFromQuery` calls `periodProblem` without `limits`, so it only checks the date shape and ordering. A URL period that exceeds the API's range or bucket ceilings is accepted, and the API's own refusal covers it.
- An unknown `interval` in the query falls back to the fallback period's interval. The query's own dates are still used.
- `bucketCount` for `week` is an upper bound, so `periodProblem` can report `'too-many-buckets'` for a range that the API's exact count would allow.
