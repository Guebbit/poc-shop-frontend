---
source: src/infrastructure/utils/list-row.ts
source_sha256: 7bf537ecdfe266821e3346a294f8f1e1cf31896b5d2f71711b1049243abedfbc
context_sha256: 2a4b8df7f33caa848982824cc63f6076fdb403471cffdb2c992a71798564b627
generated_at: 2026-12-14T10:03:17.979720+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/list-row.ts

## Purpose
Helpers for staff list rows that are stored with the toolkit's `partial` merge. That merge overlays a row on the full cached record, so a key the row omits (the API means "unset", never sends `null`) would keep its stale cached value. This file makes omissions explicit and flags cached records that a list row has contradicted.

## Key elements
- **`unsetOmitted(listKeys, row)`** – Returns `row` with an explicit `undefined` for every key in `listKeys` that the row lacks, so the merge overwrites stale values. Detail-only keys outside the list schema are never named, so the merge leaves them alone. `listKeys` is typed `Record<keyof TRow, true>`, so the compiler fails if the list misses a key the contract gained.
- **`createListStaleTracker(listKeys)`** – Factory (rows need an `id: string`) that keeps an internal set of stale ids and returns:
  - `note(rows, cachedOf)` – For each row with a cached record (via `cachedOf(id)`), compares every list key using lodash `isEqual`. If any differ, the id is recorded. Rows with nothing cached are skipped. An omitted key reads `undefined`, so a cleared field counts as a change.
  - `take(id)` – Returns whether the id was noted, and forgets it (`Set.delete`).

## Relationships
- `tests/cross-cutting/module-map.spec.ts` is the only listed graph neighbor. The file content shows no direct interaction with it.
- Depends on `lodash-es` (`isEqual`).

## Notes
- Only list keys are compared in the stale tracker, because rows never carry detail-only fields.
- The tracker's purpose is that a `partial` merge preserves a record's freshness. Without it, a fresh full record whose list fields changed would be served unchanged, so `take` lets the next detail read refetch.
- `unsetOmitted` casts the `Object.fromEntries` result to `Partial<TRow>`, because the keys cannot be typed otherwise.
- `take` is consume-once: a second call for the same id returns `false`.
