---
source: src/modules/stats/domain/calendar.ts
source_sha256: 0a83f2c44c74db5c4609e8d3af8be8946593e22ff8e563f4f9ebcd3657566427
context_sha256: a5fef68ce3f3b9d3177319ba7ac75d8d522cd8384cbc69efa0373c6e5c1d9d71
generated_at: 2026-12-14T12:50:43.044645+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/domain/calendar.ts

## Purpose
Represents calendar days as plain `YYYY-MM-DD` strings. This is the shape a date input holds and the stats API's `from`/`to` parameters take. The file also provides arithmetic on those days. All functions are pure and work in the browser's own time zone. The shop's zone is left to the server. Where the two differ, the server's reading of a day wins, and the stats answer carries it as `timeZone`.

## Key elements
- `isCalendarDay(value)` is a type guard (`value is string`). It checks the `YYYY-MM-DD` pattern, then round-trips through `Date` to reject days that don't exist, such as `2026-02-30`. It accepts `undefined` and returns `false` for it.
- `toCalendarDay(date)` formats any `Date` as its local `YYYY-MM-DD`.
- `addCalendarDays(day, days)` moves a day forward or back by whole days, and negative values go back. It uses `setDate`, so month and year ends roll over correctly and local midnight is kept through DST changes.
- `daysInRange(from, to)` returns the number of days between two days, with `to` counted inclusive. The same day gives `1`, and a `to` before `from` gives `0` or less.
- `midnightOf(day)` is a private helper that builds the local-midnight `Date` for a day.
- `MILLISECONDS_PER_DAY` and `DAY_PATTERN` are private constants.

## Relationships
- `src/modules/stats/domain/index.ts` is a neighbor in the dependency graph, so it presumably re-exports or exposes this module.
- `src/modules/stats/domain/period.ts` is a neighbor in the same folder. The file content doesn't show how the two interact.
- `src/modules/stats/tests/calendar.spec.ts` is the test file for this module.

## Notes
- Inputs to `addCalendarDays` and `daysInRange` must already be valid days. Neither function validates, so use `isCalendarDay` first.
- `daysInRange` applies `Math.round` to the quotient because a DST change makes a day 23 or 25 hours long.
- Adding 24 hours' worth of milliseconds would break across DST changes, which is why `addCalendarDays` uses `setDate`.
- Everything depends on the browser's zone, so results can differ from the server's idea of a day.
