---
source: tests/cross-cutting/journey-headers.spec.ts
source_sha256: e530e131c5dfa6025dadf0ce877f7fb63dd09783105d76026324e07fe135a7f2
context_sha256: 8b0058d8953d59b3887d127e17696dd04328404452d6b59b79ae3c2d0f7a0fc6
generated_at: 2026-12-14T13:37:16.462106+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/journey-headers.spec.ts

## Purpose
A Vitest spec that runs the `requires-module` header checker against the real e2e spec tree. Cross-module specs under `tests/e2e/specs/journeys/` span several modules, so no module folder owns them. Each one must declare which modules it needs with a `// requires-module: a, b` line (or `none`). That lets someone removing a module by hand find the specs that go with it. The checker's own cases are in `tests/unit/scripts/spec-headers.spec.ts`.

## Key elements
- `REPO_ROOT`: the repo root, resolved two levels above this file via `import.meta.url`.
- Test "name only real modules, and every journey carries one": asserts `headerProblems(REPO_ROOT, Object.keys(moduleTiers))` returns `[]`.
- Test "reads as many files as an independent glob finds": a canary. It globs `tests/e2e/specs/**/*.ts` with `globSync`. It then checks the glob is non-empty and that `scannedSpecFiles(REPO_ROOT)` has the same length. This ensures an empty problem list means every spec was read, not that the scan found nothing.

## Relationships
- `scripts/spec-headers.ts`: supplies `headerProblems` (validation) and `scannedSpecFiles` (the files the checker scans). This spec is the integration check for both.
- `scripts/module-manifest.ts`: supplies `moduleTiers`. Its keys are the list of valid module names that headers may reference.

## Notes
- The canary compares file counts only. It does not compare file names.
- `globSync` is imported from `node:fs`.
