---
source: tests/unit/infrastructure/tour-seen.spec.ts
generated_at: 2026-12-14T14:49:46.385555+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/tour-seen.spec.ts

## Purpose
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
