---
source: src/modules/tasks/tests/task-kind.spec.ts
generated_at: 2026-12-14T13:03:29.715740+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/task-kind.spec.ts

## Purpose
Vitest spec for `taskKindKey`. It checks that known task kinds map to their own translation key and that unrecognized kinds fall back to a generic key. It also checks that the generic key has a translation in every locale.

## Key elements
- **Known-kind test**: `it.each(Object.values(TaskKind))` runs once per enum value. Each run expects `taskKindKey(kind)` to equal `` `task-kind.${kind}` ``.
- **Unknown-kind test**: `taskKindKey('kind_from_the_future')` must return `'task-kind.unknown'`. This simulates a newer backend sending a kind the client doesn't know.
- **Locale test**: `it.each` over `en` and `it_` (the Italian locale, aliased to avoid clashing with Vitest's `it`). It asserts `locale['task-kind'].unknown` is truthy in each.

## Relationships
- `src/modules/tasks/task-kind.ts`: provides `taskKindKey`, the function under test.
- `src/modules/tasks/enums.ts`: provides `TaskKind`. The known-kind test iterates over its values, so new enum members are covered automatically.

## Notes
- The locale test only checks the `unknown` entry. It does not check that each `TaskKind` value has a translation.
- The spec also imports the `en.json` and `it.json` locale files directly. Adding a new locale means adding it to the locale `it.each` table, because locales aren't discovered automatically.
