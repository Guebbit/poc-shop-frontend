---
source: src/modules/account/tests/permission-list.spec.ts
generated_at: 2026-12-14T10:26:14.416158+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/permission-list.spec.ts

## Purpose
Vitest spec for `permissionsOf`, which turns a session's permission rules into one line per subject. Each line lists its actions in sorted order, and each action is flagged "own rows only" when every rule for that action carries the `userId` condition and no other.

## Key elements
- `OWN` — fixture condition `{ userId: '$caller.id' }`, the form the server writes for "the person's own rows".
- `describe('permissionsOf')` — the single suite. Its cases cover:
  - Empty input returns `[]`.
  - Lines are grouped by subject and sorted by subject, then by action.
  - A rule with the `userId` condition gives `ownOnly: true`.
  - A `tenantId` condition alone gives `ownOnly: false`.
  - A visibility condition such as `{ active: true }` gives `ownOnly: false`.
  - If an own rule and an unconditioned rule exist for the same action, the result is `ownOnly: false` in either order.
  - A rule may name several actions and subjects (arrays), which expand to every combination. For example, 2 actions × 2 subjects gives 2 lines with 2 actions each.
  - A rule with `inverted: true` is skipped, so the result is `[]`.

## Relationships
- Imports `permissionsOf` and the `PermissionRule` type from `src/modules/account/domain/permission-list.ts` (written `../domain/permission-list.ts` in the import). That file is the only unit under test, and the spec drives it directly with no mocks.

## Notes
- Result lines have the shape `{ subject, actions: [{ action, ownOnly }] }`.
- The "wider one wins" rule is checked with both input orders, so the merge must not depend on rule order.
