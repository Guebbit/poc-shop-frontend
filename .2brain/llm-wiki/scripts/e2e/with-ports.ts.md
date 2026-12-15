---
source: scripts/e2e/with-ports.ts
source_sha256: 10c055cef0d5be32feaa2f0fc6ad6e138f3f3b0b22dfaa0a7f349f5a66685c5d
context_sha256: e17ee65f90923e65da3ba8141aa4b6a99824a3c9062119265c58f64f8b866969
generated_at: 2026-12-14T09:40:06.772412+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/with-ports.ts

## Purpose
A small CLI wrapper that runs a command after substituting the e2e port placeholders `{E2E_APP_PORT}` and `{E2E_BACKEND_PORT}` in its arguments. It exists because `npm run` doesn't read `.env` and a `package.json` script can't express a default value. Scripts such as `start-server-and-test` URLs and `vite preview --port` can therefore name a port with a placeholder, and this wrapper fills in the number. The source file's `@see` tag points to an "e2e-ports" section in a run-locally build doc.

## Key elements
- **`process.loadEnvFile()`**: loads `.env` into `process.env`, as `run-shards.ts` does. A missing file is ignored, since CI supplies env directly.
- **Argument rewriting**: takes `process.argv.slice(2)` and maps every argument through `withPorts`. The first result is the command and the rest are its arguments.
- **`spawn(command, commandArguments, { stdio: 'inherit' })`**: runs the command attached to the terminal.
- **Signal forwarding**: `SIGTERM` and `SIGINT` received by this process are passed on to the child.
- **Exit handling**: on the child's `close` event, exits with the child's exit code, or `1` if there is none (for example, when the child was killed by a signal).

## Relationships
- Imports `withPorts` from `./ports` (`scripts/e2e/ports.ts`), which does the actual placeholder substitution. This file only applies it to each argument and runs the result.

## Notes
- The command name (first argument) is also passed through `withPorts`, not just the arguments.
- The command is spawned without a shell, so arguments are passed as-is.
- Environment is loaded before the arguments are rewritten, so the port values from `.env` are available to `withPorts` at that point.
