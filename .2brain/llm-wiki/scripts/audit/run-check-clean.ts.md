---
source: scripts/audit/run-check-clean.ts
source_sha256: 1440a67f548c8615ebe5ab12c187cc4f34d2a6ed720c150b49398a600850399f
context_sha256: a250385511721c3f3e77eff8d5ffbfb22f01005e85fafea176bfae419aab7834
generated_at: 2026-12-14T09:28:43.384061+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/run-check-clean.ts

## Purpose
Executable entry point (`#!/usr/bin/env tsx`) for the audit tripwire described in `scripts/audit/RULES.md`, rule 6. It is a thin wrapper that forwards command-line arguments to the real logic in `check-clean.ts` and uses the result as the process exit code.

## Key elements
- **Top-level call:** `process.exitCode = main(process.argv.slice(2))`. It imports `main` from `./check-clean` and passes it the arguments after the script name.
- **Usage (from the header doc):**
  - `npm run audit:check-clean -- snapshot <run-folder> [--repo <path>...]`
  - `npm run audit:check-clean -- compare <run-folder> [--repo <path>...]`
- **Exit codes:** 0 means clean, 1 means it lists what changed, 2 means bad usage.

## Relationships
- Depends only on `scripts/audit/check-clean.ts`, which exports `main`. All argument parsing, snapshotting, and comparing live there. This file adds no logic.

## Notes
- The check reports a write after the fact. It does not prevent one.
- The current directory is always audited. `--repo` adds more repos, for example the paired frontend.
- `main` is called synchronously and its return value is used directly as the exit code. It is not awaited.
