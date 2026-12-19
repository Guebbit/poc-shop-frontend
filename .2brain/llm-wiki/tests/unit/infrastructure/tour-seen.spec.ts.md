---
source: tests/unit/infrastructure/tour-seen.spec.ts
generated_at: 2026-12-19T12:22:19.325108+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/tour-seen.spec.ts

## Purpose
Vitest unit tests for `src/infrastructure/tour-seen.ts`, the module that records which onboarding tours a browser has already shown. The tests pin down the record's key scheme, persistence in a single `localStorage` entry, size cap, six-month expiry, and tolerance of corrupted data.

## Key elements
- `beforeEach`: clears `localStorage` so each test starts empty.
- `tourSeenKey` tests:
  - Keys differ by account, tour and version.
  - A guest (`undefined` account) gets the literal key `guest:welcome:1`, never an account id.
- `markTourSeen` / `hasSeenTour` tests:
  - A marked key is remembered, and only that exact key.
  - Bumping the version makes the tour count as unseen again.
  - Adding a new key keeps earlier ones. Marking a key twice does not duplicate it.
  - Past the cap, the oldest keys are dropped. After 45 marks, `a:tour0:1` is gone and `a:tour44:1` remains. The cap's exact value isn't visible here, only that it is below 45.
  - A damaged record (`'{not json'`) reads as empty without throwing, and a later `markTourSeen` works.
  - A parameterized `it.each` checks that malformed records are ignored: not a record shape, no time field, or `keys` not a list.
  - Expiry: a record is still valid at 182 days and forgotten at 184 days. A later `markTourSeen` restarts the clock.

## Relationships
It has no graph neighbors. Its only imports are `hasSeenTour`, `markTourSeen` and `tourSeenKey` from the module under test (`src/infrastructure/tour-seen.ts`), plus `vitest`.

## Notes
- The storage key is `toursSeen`. The stored shape has `savedAt` and `keys` fields, as seen in the malformed-record cases.
- Both functions take an optional trailing "now" timestamp in milliseconds (e.g. `markTourSeen('a:one:1', 0)`, `hasSeenTour('a:one:1', 182 * day)`). That makes expiry tests deterministic without fake timers.
- The expiry window is measured from the record's last change, not from each key's own marking time. Marking any key refreshes the whole record.
- The tests need a `localStorage` implementation in the test environment, such as jsdom.
