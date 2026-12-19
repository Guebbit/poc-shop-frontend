---
source: src/modules/stats/domain/period.ts
source_sha256: f799b176c9862989fd010b55237e44376ae8c808016fdadce9f260d4e85fee49
context_sha256: bdaf74103205fe069549f06334ac612f5276cd443d1bc3ad168fcfcdc6d98819
generated_at: 2026-12-19T11:46:43.442185+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/domain/period.ts

## Purpose
Defines the "period" a stats page asks about: a first day, a last day and a bucket size (interval). It also holds the validation rules the API enforces, so the form can reject a bad period before making a request. The API's ceilings are not stored here. They arrive as `StatsLimits` (carried on every period answer, with the store keeping the last). All functions are pure, and "today" is always passed in.

## Key elements
- `StatsPeriodChoice`: `{ from, to, interval }`. `from` and `to` are inclusive `YYYY-MM-DD` strings, and `interval` is a `StatsInterval`.
- `PeriodProblem`: the error keys `'invalid' | 'reversed' | 'too-long' | 'too-many-buckets'`, which the form translates.
- `PeriodPreset` and `PERIOD_PRESETS`: the quick choices `last-7`, `last-30`, `last-90` and `this-year`, listed in button order.
- `bucketCount(from, to, interval)`: how many buckets a range makes. For `day` it is the number of days. For `week` it is `ceil(days / 7) + 1`, an upper bound because weeks start on Monday. For `month` it is the number of calendar months touched.
- `autoInterval(from, to)`: picks `day` for ranges up to 31 days, `week` up to 183 days, and `month` beyond that.
- `periodProblem(period, limits?)`: returns the first problem found, or `undefined`. It checks in this order:
  1. Both dates are valid calendar days, otherwise `invalid`.
  2. The range is at least one day, otherwise `reversed`.
  3. If `limits` is given, the range is at most `maxRangeDays` (`too-long`) and the bucket count is at most `maxBuckets` (`too-many-buckets`).
- `presetPeriod(preset, today)`: builds a period ending today. `this-year` starts on January 1 of today's year. The `last-N` presets start at `addCalendarDays(today, 1 - N)`. The interval comes from `autoInterval`.
- `periodFromQuery(query, today)`: reads `from`, `to` and `interval` from `route.query`. It falls back to `last-30` if the dates are not strings or the period fails `periodProblem`. An unknown `interval` is replaced by the fallback's interval.

## Relationships
- Imports `addCalendarDays`, `daysInRange` and `isCalendarDay` from `src/modules/stats/domain/calendar.ts`, and `StatsInterval` from `src/modules/stats/domain/enums.ts`.
- Takes the `StatsLimits` type from `@types`. The store (`src/modules/stats/store.ts`) keeps the last limits the API returned.
- Is re-exported through `src/modules/stats/domain/index.ts` for the rest of the module.
- Is used by the period form (`src/modules/stats/components/StatsPeriodForm.vue`), the stats views (`src/modules/stats/views/StatsDashboard.vue`, `src/modules/stats/views/StatsProductSales.vue`) and the store. `periodFromQuery` lets a dashboard link carry the period to a product page. `src/modules/stats/components/ProductsSection.vue` is also a neighbor.
- Is covered by `src/modules/stats/tests/domain.spec.ts` and `src/modules/stats/tests/stats-period-form.spec.ts`.

## Notes
- `periodFromQuery` calls `periodProblem` without limits, so it checks only the date shape and order. A period it returns can still exceed the API's ceilings, and the API's own refusal covers that case.
- `bucketCount` for `week` is deliberately an upper bound, so it can reject ranges that would actually fit.
- `today` must be in the shop's time zone, as the doc comments state. It is injected so the functions can be tested.
