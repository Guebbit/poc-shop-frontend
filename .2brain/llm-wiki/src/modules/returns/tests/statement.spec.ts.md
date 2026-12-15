---
source: src/modules/returns/tests/statement.spec.ts
source_sha256: 491e477995f2d1ea7e566ee4522df4a3fcb1585040661715656c3868ca719281
context_sha256: bac679f4ae5d9c7f3ae31af37774dc894f30888c88e95e6e115bdb262d171622
generated_at: 2026-12-14T12:39:21.440469+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/statement.spec.ts

## Purpose
Vitest unit tests that pin the "stated day" rule used by the staff forms. Staff type a local `datetime-local` string, which becomes an instant, and that instant may never be in the future. The three staff forms share this rule, so it is tested once here.

## Key elements
- `toLocalInput` tests: a `Date` is written as local wall-clock time truncated to the minute (`2026-01-02T03:04`, with seconds dropped).
- `localToIso` tests:
  - Round trip: reading back what `toLocalInput` wrote gives the same instant as the original `Date`'s ISO string, to the minute.
  - An empty string or an unreadable string (`'not a date'`) yields nothing (asserted with `toBeUndefined`).
- `isStatedInTime` tests, using a fixed `now` of 2026-06-07 12:00 local:
  - The same minute as `now` is accepted (`true`).
  - An earlier date is accepted.
  - One minute later is rejected (`false`).
  - An empty string is rejected.

## Relationships
Imports `isStatedInTime`, `localToIso` and `toLocalInput` from `src/modules/returns/domain/statement.ts`. That module is the only code under test. The spec exercises its public behavior directly, with no mocks.

## Notes
- `isStatedInTime` takes `now` as an explicit argument, so the tests don't depend on the system clock.
- The tests build dates with the local-time `Date` constructor, so they check local-time semantics and not UTC.
