---
source: scripts/fail-script.ts
generated_at: 2026-12-14T09:42:38.712312+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/fail-script.ts

## Purpose
A last-resort handler for a script's top-level promise: it logs what failed and sets a failing exit code. It lives in its own import-free file so a docs generator can use it without loading the logger, config, or Mongoose, as the paired backend's `scripts/run-script.ts` does.

## Key elements
- `failScript(error: unknown): void`: logs `'Script failed.'` plus the error via `console.error`, then sets `process.exitCode = 1`. It does not call `process.exit()` and it does not throw.

## Relationships
The graph lists these neighbors (`scripts/contracts/generate-shared-rules.ts`, `scripts/e2e/run-shards.ts`, `scripts/e2e/write-spec-seconds.ts`, `scripts/mutation/run-tests.ts`). The file itself doesn't name them, so how each one uses it isn't visible here. The doc comment says it is meant for scripts that do not go through `runScript`, used as `main().catch(failScript)`.

## Notes
- Because it only sets `process.exitCode`, pending work can still finish and the process exits on its own with status 1.
- It has no imports by design. Adding any would defeat its purpose of being lightweight enough for a docs generator.
