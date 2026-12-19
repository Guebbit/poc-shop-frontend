---
source: tests/unit/infrastructure/utils/day-range.spec.ts
generated_at: 2026-12-19T12:22:28.331445+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/day-range.spec.ts

## Purpose
Vitest spec for the rule that turns a calendar day (a `YYYY-MM-DD` string) into its first and last instant. The rule backs the date filters on the staff lists. It also pins down that text which is not a real day yields no filter.

## Key elements
- **`startOfDayInstant` tests**: for `'2026-03-05'`, the result parses to local midnight (`new Date(2026, 2, 5, 0, 0, 0, 0)`).
- **`endOfDayInstant` tests**:
  - For `'2026-03-05'`, the result is the last local millisecond of the day (23:59:59.999), and its date is still the 5th.
  - `'2024-02-29'` keeps the leap day (date is 29).
- **Invalid-day tests**: `describe.each` runs both functions (`start` and `end`) over `undefined`, `''`, `'abc'`, `'2026-02-30'`, `'2025-02-29'`, `'2026-13-01'` and `'2026-3-5'`. Each must return `undefined`.

## Relationships
The file has no dependency-graph neighbors. Its only import is the code under test, `startOfDayInstant` and `endOfDayInstant`, from the `day-range.ts` module in `infrastructure/utils`.

## Notes
- Expectations are built from local-time `Date` constructors, so the tests assume days are read in the local timezone, not UTC.
- The return value is passed to `new Date(...)`, so it is a string or other `Date`-parseable value. The tests don't pin its exact format.
- Invalid input covers impossible dates (Feb 30, non-leap Feb 29, month 13) and the non-zero-padded `'2026-3-5'`. Both are rejected.
- `undefined` input is valid and returns `undefined`, so callers can pass an unset filter straight through.
