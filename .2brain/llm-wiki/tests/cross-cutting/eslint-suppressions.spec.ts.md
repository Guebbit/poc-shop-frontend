---
source: tests/cross-cutting/eslint-suppressions.spec.ts
generated_at: 2026-12-19T12:00:55.886083+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/eslint-suppressions.spec.ts

## Purpose
A Vitest guard on the repo-root ESLint suppressions file. That file freezes existing hits of the UI-guideline lint rules (`local/field-autofill` and its siblings), so new violations fail lint while old ones wait for a fix pass. The list is meant to only shrink (`eslint --prune-suppressions` removes fixed hits). This spec stops it from growing by accident.

## Key elements
- `ROOT`: `process.cwd()`. Tests are expected to run from the repo root.
- `FROZEN_RULES`: the only rule ids a suppression may name, each with a maximum total of frozen hits:
  - `local/field-autofill`: 142
  - `local/no-number-input`: 7
  - `local/submit-button`: 0
  - `local/navigation-is-a-link`: 2
  - `local/img-dimensions`: 4
- `Suppressions`: type for the file's shape, `{ [file]: { [rule]: { count } } }`.
- `suppressions` and `rows`: the parsed JSON, and a flattened list of `{ file, rule, count }` entries.
- Tests in `describe('eslint-suppressions.json')`:
  - Every rule id in the file is in `FROZEN_RULES`. This catches a stray `eslint --suppress-all`.
  - Every path in the file exists on disk. ESLint never reports a deleted file's entry, so this is the only check for stale paths.
  - `it.each` over `FROZEN_RULES`: each rule's summed `count` is at most its ceiling.

## Relationships
No graph neighbors. The spec reads the suppressions JSON file directly from disk and checks that the paths listed there exist. It also refers to the `lint:fix` script and lint-staged, which run `eslint --prune-suppressions`.

## Notes
- Ceilings may be lowered but never raised.
- Shared rule ids (`no-restricted-syntax`, `no-restricted-properties`, `better-tailwindcss/…`) are deliberately never frozen. Freezing one would freeze every future ban under that id. A hit on those rules needs a reasoned `eslint-disable-next-line` instead.
- `local/submit-button` has a ceiling of 0, so any frozen hit for it fails the test.
