---
source: tests/unit/infrastructure/tour-seen.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:49:46.385555+00:00
=======
generated_at: 2026-12-19T06:40:06.765484+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/tour-seen.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `src/infrastructure/tour-seen.ts`, the module that records which onboarding tours a browser has already shown. The tests pin down that the record is keyed by account, tour and version, stored in a single `localStorage` entry, capped in size, expired after about six months, and tolerant of corrupted data.

## Key elements
- `beforeEach` — clears `localStorage` so every test starts empty.
- `tourSeenKey` tests
  - The key differs by account id, tour name and version.
  - A guest (`undefined` account) gets the literal key `guest:welcome:1`, never an account id.
- `markTourSeen` / `hasSeenTour` tests
  - A marked key is remembered, and only that exact key.
  - Bumping the version makes the tour count as unseen again.
  - Earlier keys survive when new ones are added, and a repeated mark causes no duplicate.
  - The cap drops the oldest keys: after marking 45 keys, `a:tour0:1` is gone and `a:tour44:1` remains.
  - Invalid JSON in the `toursSeen` storage key is read as empty and does not throw. A later `markTourSeen` then works normally.
  - `it.each` cases: a non-record object, a record without a time, and a record whose `keys` is not a list are all ignored (`hasSeenTour` returns false).
  - Expiry: with an injected timestamp, a record marked at time 0 is still valid at day 182 and gone at day 184. A new mark at day 100 restarts the clock, so the older key is still seen at day 250.

## Relationships
The file imports only `hasSeenTour`, `markTourSeen` and `tourSeenKey` from the module under test, `src/infrastructure/tour-seen.ts` (imported via the `@/infrastructure/tour-seen.ts` alias). It has no graph neighbors.

## Notes
- `markTourSeen` and `hasSeenTour` take an optional second argument, a timestamp in ms, which the tests use to simulate time without fake timers.
- The storage key is `toursSeen`. The stored shape, as the invalid-record cases show, is `{ savedAt, keys: string[] }`.
- The tests only show that the cap lies between 1 and 44 keys. 45 marks evict the first key, but the exact limit is not asserted.
- The expiry window is only bracketed (182 days valid, 184 days expired), not tested at an exact boundary.
=======
Vitest unit tests for `src/infrastructure/tour-seen.ts`, the module that records which onboarding tours a browser has already shown. The tests pin down how keys are built, how they persist in a single `localStorage` record, and how the record is capped, expired and tolerated when damaged.

## Key elements
- **`beforeEach`**: clears `localStorage` so every test starts clean.
- **`tourSeenKey` tests**:
  - The key differs by account, tour and version.
  - A guest (`undefined` account) gets the key `guest:welcome:1`, never an account id.
- **`markTourSeen` / `hasSeenTour` tests**:
  - A marked key is remembered, and other keys are not.
  - Bumping the version makes the tour unseen again.
  - Adding keys keeps earlier ones. Repeating a key does not duplicate it.
  - Cap: after marking 45 keys, the oldest (`a:tour0:1`) is dropped and the newest (`a:tour44:1`) is kept.
  - Damaged data: invalid JSON in the `toursSeen` item reads as empty and doesn't throw, and a later `markTourSeen` works normally.
  - Malformed shapes (`it.each`): a non-record object, a record missing `savedAt`, and a record whose `keys` is not an array are all ignored.
  - Expiry: a record is seen at 182 days and forgotten at 184 days after its last change. Marking another key at day 100 restarts the clock, so the first key is still seen at day 250.

## Relationships
The file has no graph neighbors. It imports `hasSeenTour`, `markTourSeen` and `tourSeenKey` from `src/infrastructure/tour-seen.ts`, the module under test.

## Notes
- Storage lives under the `localStorage` key `toursSeen`. The record has the shape `{ savedAt, keys: string[] }`.
- `markTourSeen` and `hasSeenTour` take an optional time argument (ms), so expiry is tested with explicit timestamps rather than fake timers.
- The test never states the exact cap or expiry values. It shows only that 45 marks overflow the cap and that six months is between 182 and 184 days.
- The test needs a `localStorage` implementation in the test environment, such as jsdom.
>>>>>>> core
