---
source: tests/unit/scripts/e2e/cypress-spec-globs.spec.ts
source_sha256: d6c19aebd3b7241862b088ee6beceecf4c4193251ca0c63100f9071c3daef109
context_sha256: 42d3a1bd09e65bfe75296f29b906001920101cb1afc1013d39431b98d05e2614
generated_at: 2026-12-14T14:59:11.267007+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/cypress-spec-globs.spec.ts

## Purpose
A Vitest guard that checks every place describing the Cypress spec set agrees on which specs exist. `package.json` cannot import the shared glob constants, so its `--spec` arguments are resolved against the real filesystem and compared as file sets, not strings. This catches cases where a shallow glob and a recursive one look alike but schedule different suites. Cypress intersects `--spec` with `specPattern`, so a mismatch would otherwise fail silently with a green run.

## Key elements
- `REPO_ROOT`: the repo root, resolved four levels above this file.
- `resolve(globs)`: runs `globSync` from the repo root, normalises separators to `/`, and sorts the results.
- `scripts()`: reads the npm `scripts` map from `package.json`.
- `specArgumentOf(scriptName)`: extracts the `--spec` argument of an npm script and splits it on commas. For `test:e2e:serial` it reads the default inside `${E2E_SPEC:-...}`.
- Suite agreement tests:
  - `test:e2e:serial` and `test:e2e:live` must resolve to `FUNCTIONAL_SPEC_GLOBS`.
  - `test:e2e:visual` and `test:e2e:visual:update` must resolve to `VISUAL_SPEC_GLOBS`.
  - `test:e2e:antibot` must resolve to `ANTIBOT_SPEC_GLOBS`.
- Partition test: the functional, visual and antibot suites must be disjoint, and together must equal `ALL_SPEC_GLOBS`.
- Antibot isolation test: every antibot spec must have a name ending in the antibot suffix the test checks for, and no functional file may contain `.antibot.`.
- Non-empty guard: functional must have more than 20 specs and visual more than 5, so an empty set can't pass vacuously.
- `codeLinesOf(file)`: reads a file as text and drops comment lines.
- "Nothing spells the spec set by hand" test: for three config and script files, no code line may inline a `*…​.cy.ts` or `{cy,spec}` glob, and the file must mention `SPEC_GLOBS`.

## Relationships
- Imports `ALL_SPEC_GLOBS`, `ANTIBOT_SPEC_GLOBS`, `FUNCTIONAL_SPEC_GLOBS` and `VISUAL_SPEC_GLOBS` from `scripts/e2e/cypress-spec-globs.ts`, the single source of truth under test.
- Reads `scripts/e2e/run-shards.ts` as text and checks that it uses the shared constant rather than inlining a glob.
- The other neighbors (`totp.ts`, the account and cart spec files, `idempotent-calls.ts`) are not referenced in this file's content. They are likely only related through the glob results or the e2e directory.

## Notes
- Config files are read as text, not imported, because importing them would pull their plugin graphs into jsdom. The file cites `mutate-scope.spec.ts` as precedent for reading `vitest.config.ts` the same way.
- Comment lines are filtered out so that prose discussion of paths doesn't trigger the inline-glob check. Only globs in code fail it.
- The `--spec` regex handles both quoted and unquoted arguments and the `${E2E_SPEC:-…}` wrapper. A change in script format could break `specArgumentOf`, which asserts that a match exists.
- `globSync` is imported from `node:fs`, and `toSorted` is used, so a recent Node version is required.
