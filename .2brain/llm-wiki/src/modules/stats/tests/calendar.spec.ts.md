---
source: src/modules/stats/tests/calendar.spec.ts
source_sha256: 161558f5bdf81b0f4bfd1f83ea1f02f811178a20ee865d50710116ba55e25a57
context_sha256: ccdf9114d95a2881090cd6526a56a1c9f49bede86df02991e2e10bf4d96e47cc
generated_at: 2026-12-14T12:52:49.382252+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/calendar.spec.ts

## Purpose
Vitest unit tests for the calendar-day helpers in `src/modules/stats/domain/calendar.ts`. They pin down how calendar days (date strings in `YYYY-MM-DD` form) are validated, shifted, counted and produced from `Date` objects.

## Key elements
- **`isCalendarDay` suite**: accepts `2026-10-12` and the leap day `2024-02-29`. It refuses `undefined`, `''`, unpadded `2026-2-3`, impossible dates (`2026-02-30`, `2025-02-29`, `2026-13-01`) and free text (`tomorrow`).
- **`addCalendarDays` suite**: checks that adding or subtracting days crosses a month end (`2026-01-31` + 1 → `2026-02-01`) and a year start (`2026-01-01` − 1 → `2025-12-31`). It also checks that a leap day is handled (`2024-02-28` + 2 → `2024-03-01`).
- **`daysInRange` suite**: the range is inclusive of both ends, so a single day gives 1 and `2026-10-01` to `2026-10-07` gives 7. A reversed range returns 0 or less. The test only asserts `<= 0`, not an exact value.
- **`toCalendarDay` suite**: `new Date(2026, 0, 5)` becomes `'2026-01-05'`, so month and day are zero-padded.

## Relationships
Imports `addCalendarDays`, `daysInRange`, `isCalendarDay` and `toCalendarDay` from `src/modules/stats/domain/calendar.ts`, the only module under test. It has no other dependencies besides `vitest`.

## Notes
- `toCalendarDay` is tested with a local-time `Date` constructor (`new Date(2026, 0, 5)`). The test therefore assumes the conversion uses local date parts.
- The reversed-range behavior is deliberately loose. Callers should not rely on a specific negative or zero value from these tests.
