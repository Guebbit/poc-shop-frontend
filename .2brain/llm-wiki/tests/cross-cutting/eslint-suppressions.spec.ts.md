---
source: tests/cross-cutting/eslint-suppressions.spec.ts
generated_at: 2026-12-14T13:36:53.867632+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/eslint-suppressions.spec.ts

## Purpose
A Vitest spec that guards the ESLint suppressions file at the repo root, which freezes existing hits of the UI-guideline lint rules (`local/field-autofill` and its siblings). New hits fail lint, while old ones wait for a fix pass. The list may only shrink: `eslint --prune-suppressions` (run in `lint:fix` and lint-staged) removes fixed hits. This spec stops the file from growing by accident. The file's own doc comment points to a "the-frozen-list" section of a design-lint doc.

## Key elements
- `ROOT`: `process.cwd()`. Tests are expected to run from the repo root.
- `FROZEN_RULES`: the only rule ids a suppression may name, each with a maximum frozen-hit ceiling:
  - `local/field-autofill`: 142
  - `local/no-number-input`: 7
  - `local/submit-button`: 0
  - `local/navigation-is-a-link`: 2
  - `local/img-dimensions`: 4
- `Suppressions`: type for the JSON shape, `{ [file]: { [rule]: { count } } }`.
- `suppressions`: the parsed suppressions JSON, read from `ROOT`.
- `rows`: the file flattened into `{ file, rule, count }` entries.
- Tests in `describe('eslint-suppressions.json')`:
  - **Rule ids:** every rule id must be in `FROZEN_RULES`. This catches a stray `eslint --suppress-all`.
  - **File paths:** every path must exist on disk. ESLint never reports a deleted file's entry, so stale entries would otherwise linger.
  - **Ceilings:** an `it.each` over `FROZEN_RULES` checks that each rule's summed `count` is at most its ceiling.

## Relationships
The spec has no dependency-graph neighbors. It reads the suppressions JSON from the working directory and checks that each listed path exists, using Node `fs` and `path`. It uses `vitest` for the test API.

## Notes
- Lower a ceiling when convenient, but never raise one.
- Shared rule ids are deliberately never frozen: `no-restricted-syntax`, `no-restricted-properties` and `better-tailwindcss/…`. One id would freeze every future ban under it. A hit on those rules takes a reasoned `eslint-disable-next-line` instead.
- `local/submit-button` has a ceiling of 0, so no hits may be frozen for it.
