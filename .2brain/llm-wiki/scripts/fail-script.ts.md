---
source: scripts/fail-script.ts
source_sha256: b156b5263aabfd5fac59c4742e6b01e30c9af5fa5cf2cfc14fc13edc143a04b6
context_sha256: f356d40bf92c0a8fd98db7e5b8f334e0f4eddc47d0100b4d2123120a8a23fb06
generated_at: 2026-12-19T10:53:09.933618+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/fail-script.ts

## Purpose
A last-resort handler for a script's top-level promise. It reports the failure and sets a non-zero exit code. It has no imports, so a docs generator can use it without loading the logger, the config or Mongoose, which `<paired-backend>/scripts/run-script.ts` does load.

## Key elements
- `failScript(error: unknown): void` is the only export. It logs `'Script failed.'` plus the error with `console.error`, then sets `process.exitCode = 1`. It does not call `process.exit()`.

## Relationships
The graph lists these neighbors as related:
- `scripts/contracts/generate-shared-rules.ts`
- `scripts/e2e/run-shards.ts`
- `scripts/e2e/write-spec-seconds.ts`
- `scripts/mutation/ci/cli.ts`
- `scripts/mutation/run-diff.ts`
- `scripts/mutation/run-tests.ts`

The file doesn't name any of them, so I can't say how each uses it. The doc comment says it is meant for scripts that don't go through `runScript`, written as `main().catch(failScript)`.

## Notes
- Because it only sets `process.exitCode`, pending work can finish before the process exits.
- It is deliberately dependency-free. Don't add imports, because that would defeat its reason for being a separate file.
