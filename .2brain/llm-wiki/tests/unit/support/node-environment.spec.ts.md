---
source: tests/unit/support/node-environment.spec.ts
source_sha256: 0d93a55c726ccfbb329cf668028e3e11b848661bea6ed91e2d147cb937c685bb
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:07:30.930297+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/support/node-environment.spec.ts

## Purpose
A regression test confirming that the unit test setup file loads in a Vitest `node` environment, where no DOM exists. Without this guarantee, any spec that opts into `@vitest-environment node` would crash before it starts.

## Key elements
- `// @vitest-environment node` — per-file pragma that switches this spec from the default environment to Node.
- `describe('unit setup in the node environment')` — single suite containing the check.
- `it('loads without a DOM')` — asserts `typeof HTMLElement` is `'undefined'`. This confirms the Node environment is active, with no DOM globals. The test running at all shows the setup file loaded without error.

## Relationships
No graph neighbors. The file imports only `describe`, `expect` and `it` from `vitest`. The comment refers to a "unit setup file", but this file doesn't import or name it. Vitest's config presumably applies that setup file to this spec.

## Notes
- The test body is trivial. The real check is that Vitest can start this spec under the Node environment with the shared setup applied.
- If the setup file touches DOM globals such as `HTMLElement` or `window` unguarded, this spec fails before the assertion runs.
