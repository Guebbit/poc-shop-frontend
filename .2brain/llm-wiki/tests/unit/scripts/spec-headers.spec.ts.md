---
source: tests/unit/scripts/spec-headers.spec.ts
source_sha256: 191ae62b915a135fb63767f131b1230bc13518bc464c4c14453b4d79cfc5c95f
context_sha256: 5b4140c1aca2e567eed81d5be1430d489661f5b1b875bc449f57bbcc32205584
generated_at: 2026-12-14T15:06:57.785061+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/spec-headers.spec.ts

## Purpose
Vitest unit tests for the `requires-module` header check in `scripts/spec-headers.ts`. Instead of scanning the real checkout, each test builds a small scratch directory tree and verifies which headers `headerProblems` accepts and which it reports.

## Key elements
- `root` — scratch checkout root, created with `mkdtempSync` in the OS temp dir before each test and removed in `afterEach`.
- `write(relative, content)` — helper that writes a file under `root`, creating parent folders.
- `known` — the list of valid module names used in the tests (`['cart', 'orders']`).
- Test cases for `headerProblems(root, known)`:
  - A file in `tests/e2e/specs/journeys/` with no header yields `<path> has no "// requires-module: a, b" (or "none") line.`
  - `// requires-module: none` and comma-separated known names (extra whitespace tolerated, e.g. `cart,  orders`) in journeys produce no problems.
  - An unknown name anywhere under `tests/e2e/specs/` yields `<path> requires "carts", which is not a module.`
  - A spec outside `journeys/` without a header is not reported.
  - A missing specs folder returns an empty list.

## Relationships
- Imports `headerProblems` from `scripts/spec-headers.ts`, the only unit under test. The tests rely on it taking a root directory and a list of known module names, and returning an array of problem strings with root-relative paths.

## Notes
- Header presence is required only under `tests/e2e/specs/journeys/`. Header validity (names being known modules) is checked for specs anywhere under `tests/e2e/specs/`.
- Each test gets a fresh temp directory, so cases do not share state.
