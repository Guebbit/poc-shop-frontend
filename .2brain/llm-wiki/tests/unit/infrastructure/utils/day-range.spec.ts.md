---
source: tests/unit/infrastructure/utils/day-range.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:49:56.012323+00:00
=======
generated_at: 2026-12-19T06:40:15.315791+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/day-range.spec.ts

## Purpose
Vitest spec for `startOfDayInstant` and `endOfDayInstant`, imported through the `@/` path alias from `infrastructure/utils/day-range.ts`. These helpers back the date filters on the staff lists. A calendar day string is turned into its first and last instant, and text that is not a real day yields no filter (`undefined`).

## Key elements
<<<<<<< HEAD
- **`describe('startOfDayInstant')`**: asserts that `'2026-03-05'` gives local midnight (`new Date(2026, 2, 5, 0, 0, 0, 0)`).
- **`describe('endOfDayInstant')`**:
  - Asserts that `'2026-03-05'` gives the last local millisecond of the day (23:59:59.999), and that its date is still the 5th.
  - Asserts that the leap day `'2024-02-29'` is kept (date is 29).
- **`describe.each` over `start` and `end`** ("the %s of a day that does not exist"): for both functions, each of these inputs returns `undefined`:
  - `undefined`
  - `''`
  - `'abc'`
  - `'2026-02-30'`
  - `'2025-02-29'`
  - `'2026-13-01'`
  - `'2026-3-5'`

## Relationships
The dependency graph lists no neighbors for this file. The only import besides Vitest is the unit under test, the `day-range.ts` module reached through the `@/infrastructure/utils/day-range.ts` alias.

## Notes
- Expected values are built with the local-time `Date` constructor (month is 0-based, so `2` means March). The tests therefore compare against local time, not UTC.
- The functions' return values are wrapped as `new Date(x ?? '')` before comparison. This implies they return something `Date` can parse, or `undefined`. The spec does not say what type it is.
- Invalid-input cases cover missing, empty, non-date text, impossible calendar dates (including a non-leap Feb 29), an out-of-range month, and a non-zero-padded date.
=======
- **`startOfDayInstant` tests**: for `'2026-03-05'`, the result parsed as a `Date` equals local midnight (`new Date(2026, 2, 5, 0, 0, 0, 0)`).
- **`endOfDayInstant` tests**:
  - For `'2026-03-05'`, the result equals the last local millisecond, `23:59:59.999`, and still falls on day 5.
  - A leap day (`'2024-02-29'`) is kept and stays on day 29.
- **`describe.each` over `start` and `end`**: runs the same cases against both functions. Each of `undefined`, `''`, `'abc'`, `'2026-02-30'`, `'2025-02-29'`, `'2026-13-01'` and `'2026-3-5'` must return `undefined`.

## Relationships
The dependency graph lists no neighbors for this file. It imports `startOfDayInstant` and `endOfDayInstant` from `@/infrastructure/utils/day-range.ts`, the module under test.

## Notes
- Expectations are built from local-time `Date` components, so the functions use the local timezone, not UTC.
- The tests parse the returned value with `new Date(x ?? '')`. This means the functions return a string or `undefined`, and the string is parseable by `Date`. The exact string format is not asserted.
- Invalid input covers more than nonsense text. Impossible dates (Feb 30, Feb 29 in a non-leap year, month 13) and non-zero-padded dates (`2026-3-5`) are all rejected.
>>>>>>> core
