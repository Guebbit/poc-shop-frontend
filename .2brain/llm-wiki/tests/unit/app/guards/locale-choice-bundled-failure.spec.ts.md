---
source: tests/unit/app/guards/locale-choice-bundled-failure.spec.ts
generated_at: 2026-12-19T12:14:29.002616+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/guards/locale-choice-bundled-failure.spec.ts

## Purpose
A Vitest unit test that checks how `fetchLanguageApi` behaves when a language the build bundles fails to load. Such a failure is treated as a fault, unlike a language the build ships no file for. The function must still resolve, because callers have no `.catch`, and it must report the failure through the logger.

## Key elements
- **`vi.mock` of the locale-overrides module**: replaces `withLocaleOverrides` with a stub that resolves to the locale's own messages, so overrides don't affect the result.
- **`vi.mock` of the Italian locale file**: the factory throws `Error('chunk failed')`. This simulates a corrupt or missing chunk for the bundled Italian file.
- **`afterEach`**: calls `vi.restoreAllMocks()`.
- **Test `'warns, and resolves with an empty base'`**:
  - Spies on `logger.warn` and silences it.
  - Dynamically imports the `locale-choice` guard module and calls `fetchLanguageApi('it')`.
  - Expects the result to equal `['it', {}]`.
  - Expects `logger.warn` to have been called with a string containing `'it'` and an `Error`.

## Relationships
- Imports `fetchLanguageApi` from the `locale-choice` guard module (path alias `@/app/guards/locale-choice.ts`) and spies on the shared `logger` utility, but neither is a graph neighbor.
- It mocks the locale-overrides module and the Italian locale file.
- No other files are linked to it in the dependency graph.

## Notes
- The module under test is imported dynamically inside the test, after the mocks are set up.
- The Italian locale mock throws when the module is evaluated, which stands in for a failed chunk load.
