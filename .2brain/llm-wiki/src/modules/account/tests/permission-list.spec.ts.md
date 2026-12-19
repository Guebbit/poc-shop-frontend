---
source: src/modules/account/tests/permission-list.spec.ts
source_sha256: 91765dbfc90464059fe0125836daee4ad240595dfa40c52bd245a7a59e037dd5
context_sha256: fc729540caf41e910abeb2cded0895cab255b2a9ae85bedf6722ea196182b32c
generated_at: 2026-12-19T11:13:21.995002+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/permission-list.spec.ts

## Purpose
Vitest spec for `permissionsOf`, which turns a session's permission rules into one line per subject. Each line lists its actions, sorted, with an "own rows only" flag. The flag is set when every rule for that action carries the `userId` condition and no other condition.

## Key elements
- `OWN`: the condition the server writes for "the person's own rows" (`{ userId: '$caller.id' }`).
- `describe('permissionsOf')`: the only suite. Its cases cover:
  - Empty input returns `[]`.
  - Output is grouped by subject and sorted by subject, then by action. Each action is `{ action, ownOnly }`.
  - A rule with the `userId` condition gives `ownOnly: true`.
  - A tenant-only condition (`{ tenantId }`) does not count as ownership.
  - A visibility condition (`{ active: true }`) does not count as ownership.
  - An own-rows rule plus an unconditioned rule for the same action gives `ownOnly: false`, in either order.
  - A rule may list several actions and subjects (arrays). `['read','update']` × `['Note','Task']` gives two lines with two actions each.
  - A rule with `inverted: true` is skipped.

## Relationships
- Imports `permissionsOf` and the `PermissionRule` type from `src/modules/account/domain/permission-list.ts`. That file holds the implementation under test. This spec is the only contract shown here for its behavior.
