---
source: src/modules/tasks/tests/task-kind.spec.ts
generated_at: 2026-12-19T11:49:25.485628+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/task-kind.spec.ts

## Purpose
Vitest spec for `taskKindKey`. It checks three things. A known task kind maps to its own i18n key. An unrecognized kind falls back to a generic "unknown" key. The generic word exists in every locale file.

## Key elements
- **Known-kind test** (`it.each(Object.values(TaskKind))`): for every `TaskKind` enum value, `taskKindKey(kind)` must return `` `task-kind.${kind}` ``.
- **Fallback test**: `taskKindKey('kind_from_the_future')` must return `'task-kind.unknown'`. This simulates a newer backend sending a kind the client doesn't know.
- **Locale test** (`it.each` over `en` and `it_`): `locale['task-kind'].unknown` must be truthy in each locale's JSON.

## Relationships
- `src/modules/tasks/task-kind.ts`: provides `taskKindKey`, the function under test.
- `src/modules/tasks/enums.ts`: provides `TaskKind`. The known-kind cases are generated from its values, so new enum members are covered automatically.

## Notes
- The locale test checks only the `unknown` entry. It does not check that each `task-kind.<kind>` key exists in the locale files.
- The locale JSON files (`../locales/en.json`, `../locales/it.json`) are imported directly. Adding a new locale means adding it to the `it.each` table here, because locales are listed by hand and not discovered.
- The Italian JSON is imported as `it_` to avoid shadowing Vitest's `it`.
