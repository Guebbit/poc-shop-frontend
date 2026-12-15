---
source: tsconfig.json
source_sha256: c7b91fb93f8a68d09c11f7850ebfd78b09c1b422af3915d897fd1ef61ed5e6d2
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:14:18.728576+00:00
model: claude-code:claude-sonnet-5-5
---

# tsconfig.json

## Purpose
Root TypeScript configuration that acts as a solution-style entry point. It compiles no files itself and delegates to separate project configs via TypeScript project references.

## Key elements
- `"files": []` — the root config includes no source files directly.
- `"references"` — links four sub-projects:
  - `./tsconfig.node.json`
  - `./tsconfig.app.json`
  - `./tsconfig.vitest.json`
  - `./tsconfig.cypress.json`
- `"compilerOptions.module": "NodeNext"` — the only compiler option set at this level.

## Relationships
No dependency-graph neighbors. It relates only to the four referenced tsconfig files, which hold the actual per-environment settings. From their names, these cover Node tooling, the app, Vitest tests and Cypress tests.

## Notes
- Because `files` is empty, running `tsc` against this file alone checks nothing. Build mode (`tsc -b`) or the individual sub-configs are what do the work.
- The names of the referenced configs suggest a Vite/Vue-style project layout, but that is inferred from the names, not stated in the file.
