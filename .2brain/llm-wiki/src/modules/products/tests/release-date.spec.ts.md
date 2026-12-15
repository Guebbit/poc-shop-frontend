---
source: src/modules/products/tests/release-date.spec.ts
source_sha256: c2cd989dac96fdec81df64869f8a1872d35d21f12a35dc031917adfeffe0923f
context_sha256: 775b80594187b246457e96ead7a16abec86124de614573193150c87de64e62fb
generated_at: 2026-12-14T12:29:43.530582+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/release-date.spec.ts

## Purpose
Vitest spec for the release-date (promise-date) helpers in `src/modules/products/release-date.ts`. The field is a plain `YYYY-MM-DD` string on the wire and in the input. The tests pin down that the helpers only compare strings and never read or shift a date, so results don't depend on the host time zone.

## Key elements
- **`describe('isReleaseDateChanged')`**: tests `isReleaseDateChanged(original, next)` with `original = '2027-03-15'`.
  - A later day, an earlier day, `''` and `null` all return `true`.
  - The same day returns `false`.
  - A second table covers a held value of `undefined`, `null` or `''` (no day held). Setting `'2027-04-01'` counts as a change (`true`). Staying `''` does not (`false`).
- **`describe('dayChange')`**: tests `dayChange(original, current)`.
  - An unchanged day returns `undefined`, so it is left out of the request body.
  - A changed day returns the typed string as it is, for example `'2027-04-01'`.
  - A cleared value (`null`, `undefined` or `''`) returns `''`.

## Relationships
- Imports `dayChange` and `isReleaseDateChanged` from `src/modules/products/release-date.ts`, the only module under test. The spec contains no mocks or other dependencies besides Vitest.

## Notes
- The tests use only date-string literals and never construct `Date` objects. The module comment says nothing may read or shift a date "in any host zone". The spec itself doesn't change the time zone.
- `null`, `undefined` and `''` all mean "no day" in both functions.
