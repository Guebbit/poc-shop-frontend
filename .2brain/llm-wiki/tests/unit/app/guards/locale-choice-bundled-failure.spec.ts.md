---
source: tests/unit/app/guards/locale-choice-bundled-failure.spec.ts
source_sha256: 2ce4456e1c4014c32396b56269303ca8d3940f3b021aa617c9b7e2aa2d892b82
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:37:41.057438+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/guards/locale-choice-bundled-failure.spec.ts

## Purpose
A Vitest unit test that checks how `fetchLanguageApi` behaves when a language file the build bundles fails to load. That case counts as a fault, unlike a language the build ships no file for. The function should still resolve, because callers have no `.catch`, and it should report the failure through the logger.

## Key elements
- `vi.mock` of the locale-overrides module: replaces `withLocaleOverrides` with a stub that resolves to the locale's own messages unchanged.
- `vi.mock` of the bundled Italian locale file: throws `Error('chunk failed')` on import. This simulates a corrupt or missing chunk.
- `afterEach`: calls `vi.restoreAllMocks()`.
- Test `'warns, and resolves with an empty base'`:
  - Spies on `logger.warn` and silences it.
  - Dynamically imports the locale-choice guard module and calls `fetchLanguageApi('it')`.
  - Expects the result to equal `['it', {}]`.
  - Expects `logger.warn` to be called with a string containing `'it'` and an `Error`.

## Relationships
- The dependency graph lists no neighbors for this file.
- It tests `fetchLanguageApi`, which it imports dynamically from the locale-choice guard module via the `@/` alias.
- It spies on `logger`, imported through the `@/` alias.

## Notes
- The module under test is imported inside the test rather than at the top of the file. This way the Italian locale mock, which throws, is in place when the module loads.
- The overrides mock passes the base through unchanged, so the `{}` in the result comes from the failed locale file load and not from overrides.
