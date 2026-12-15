---
source: src/modules/account/domain/permission-list.ts
source_sha256: 0c661e37c87eb86573d3b1b381f3ea1b0a4ef697fcce68b2575fb541380fd45f
context_sha256: 09a2a5f687fb50d6ff285dca3e9a44f0b72b86d2f6054a6af15f659dcbe8cf3c
generated_at: 2026-12-14T10:13:48.204158+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/domain/permission-list.ts

## Purpose
Pure helper that turns the signed-in user's CASL ability rules into a grouped, sorted, read-only list (one line per subject, with its actions). It exists so the profile card only has to loop over the result. The data reflects what the server published and carries no authority, because the server re-checks every write.

## Key elements
- `PermissionRule` — interface for a rule as kept in `ability.rules`, reduced to what the list reads: `action` and `subject` (each a string or readonly string array), optional `conditions`, and optional `inverted`.
- `PermissionLine` — interface for one output line: `subject` (the contract's name, e.g. `Note`) and `actions`, an array of `{ action, ownOnly }` sorted by action.
- `permissionsOf(rules)` — the only export. Groups rules by subject, then by action, and sorts both levels with `localeCompare`. It returns `[]` for no rules.
- `isOwnOnly(rule)` — internal helper. It is true when the rule has `conditions` and they include a `userId` key.

## Relationships
- `src/modules/account/components/ProfilePermissions.vue` is the consumer. It renders the `PermissionLine[]` that `permissionsOf` returns.
- `src/modules/account/tests/permission-list.spec.ts` is the spec that tests this module.

## Notes
- Inverted rules (`inverted === true`) are skipped. The doc comment says the server emits none.
- Array `action` and `subject` values are expanded, so one rule can contribute to several subject/action pairs.
- `ownOnly` is true for an action only if every non-inverted rule granting it on that subject is own-only. A broader rule (no conditions, or conditions without `userId`) makes it `false`, so the wider grant wins.
- Only a `userId` condition counts as "own". Conditions such as `tenantId` or `active` narrow the rows but do not make the action `ownOnly`. The check looks only for the key's presence, not its value.
- The code uses `Array.prototype.toSorted`, which needs a runtime that supports it.
