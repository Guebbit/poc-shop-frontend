---
source: src/infrastructure/utils/day-range.ts
source_sha256: f43beac95d04843228f0cdb8c6d4c0087226d45a0c396dc28ce804e4b8b41ab3
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:02:16.126298+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/day-range.ts

## Purpose
Converts a calendar day string (`YYYY-MM-DD`, as held by a date input or carried in the URL) into the first or last instant of that day. It exists to feed the staff lists' `…From` / `…To` filters, which take instants that are inclusive at both ends. The functions are pure.

## Key elements
- `startOfDayInstant(day)`: returns the ISO 8601 UTC string for local `00:00:00.000` of the given day, or `undefined` if there is no such day.
- `endOfDayInstant(day)`: returns the ISO 8601 UTC string for local `23:59:59.999` of the given day, or `undefined` if there is no such day.
- `atTime` (private): validates the day against `DAY_PATTERN` (`/^(\d{4})-(\d{2})-(\d{2})$/`), builds a local-time `Date`, and returns it or `undefined`.

## Relationships
No graph neighbors. The file has no imports and is self-contained.

## Notes
- Days are interpreted in the **browser's local time zone**, not the server's. The file's own docs say the two differ only for a viewer far from the server.
- Invalid input (`undefined`, an empty string, a malformed string, or an impossible date such as `2026-02-30`) yields `undefined`. `atTime` detects impossible dates by checking that the month and day of the constructed `Date` still match the input, since `Date` otherwise rolls them over into the next month.
- The end bound is the last millisecond of the day (`23:59:59.999`), not midnight of the next day.
