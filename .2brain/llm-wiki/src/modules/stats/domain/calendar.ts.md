---
source: src/modules/stats/domain/calendar.ts
source_sha256: b30c4c35a6bbaf3d2ff9f6e196214a86409921b52aebfbc96c3a31b5b7f14444
context_sha256: a5fef68ce3f3b9d3177319ba7ac75d8d522cd8384cbc69efa0373c6e5c1d9d71
generated_at: 2026-12-19T11:46:17.191834+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/domain/calendar.ts

## Purpose
Represents calendar days as plain `YYYY-MM-DD` strings. This is the format a date input holds and the stats API's `from`/`to` parameters take. The file provides pure functions to validate, format and do arithmetic on those days. It computes in the browser's local zone, which doesn't change a day's neighbours. It does not decide what "today" is. The caller passes the shop's today (see `shopToday`), and the stats answer reports the zone it used as `timeZone`.

## Key elements
- `isCalendarDay(value)`: a type guard (`value is string`). It accepts `undefined`. It returns `true` only if the string matches `^\d{4}-\d{2}-\d{2}$` and round-trips through `new Date(y, m-1, d)`, so impossible dates like `2026-02-30` are rejected.
- `toCalendarDay(date)`: formats any `Date` as its local `YYYY-MM-DD`, with zero-padded month and day.
- `addCalendarDays(day, days)`: shifts a day by a whole number of days, negative allowed. It uses `setDate`, which rolls over month and year ends and keeps local midnight across DST changes.
- `daysInRange(from, to)`: the inclusive count of days between two days. It returns `1` for the same day, and `0` or less when `to` precedes `from`.
- Internal, not exported: `midnightOf` (parses a day to local midnight), `MILLISECONDS_PER_DAY` and `DAY_PATTERN`.

## Relationships
- `src/modules/stats/domain/index.ts` sits next to this file in the domain folder. It is presumably where these helpers are exposed, but its contents aren't visible here.
- `src/modules/stats/domain/period.ts` is a sibling domain file. The file's own docs say `shopToday` supplies "today", and this file has no dependencies of its own.
- `src/modules/stats/tests/calendar.spec.ts` is the spec file for this module.

## Notes
- `addCalendarDays` and `daysInRange` assume valid input. Callers should check with `isCalendarDay` first, because `midnightOf` does no validation.
- `daysInRange` rounds the day quotient with `Math.round`, because a DST change makes a day 23 or 25 hours long.
- Adding `24 * 3600 * 1000` ms to a date would drift across DST changes, which is why `addCalendarDays` uses `setDate`.
