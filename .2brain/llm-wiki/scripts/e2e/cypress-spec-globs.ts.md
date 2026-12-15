---
source: scripts/e2e/cypress-spec-globs.ts
generated_at: 2026-12-14T09:35:16.827564+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/cypress-spec-globs.ts

## Purpose
Single source of truth for where Cypress specs live. Several consumers must agree on the spec set but cannot import from each other's world, so this file exports the glob constants they share. A mismatch fails silently. Cypress intersects `--spec` with `specPattern`, so a spec outside the pattern can't be run even when named explicitly. A glob that is too shallow just schedules fewer specs while the run stays green.

## Key elements
- `FUNCTIONAL_SPEC_GLOBS`: the specs the default gate runs (`npm run test:e2e` and its serial and live siblings). It covers `tests/e2e/specs/**` and `src/modules/*/tests/e2e/**`. It excludes antibot specs everywhere, and visual specs in module folders.
- `VISUAL_SPEC_GLOBS`: `src/modules/*/tests/e2e/**/*.visual.cy.ts`. This is the pixel-diff suite. It is a report, not a gate, and sits outside `npm run complete`.
- `ANTIBOT_SPEC_GLOBS`: antibot specs under both homes. They need a backend booted with a human-challenge provider, so they run in their own shard against `antibot-backend.ts`.
- `ALL_SPEC_GLOBS`: the union of the three lists above. `specPattern` uses this one, so that `test:e2e:visual`'s `--spec` doesn't match nothing.

## Relationships
- `cypress.config.ts`, `eslint.config.ts` and `scripts/e2e/run-shards.ts` read these constants. Cypress uses them for `specPattern`, ESLint to decide which parser claims a file, and the shard runner to decide what the default gate schedules.
- `tests/unit/scripts/e2e/cypress-spec-globs.spec.ts` asserts that the `--spec` strings in `package.json`, which can't import these constants, resolve to the same files.
- `scripts/e2e/print-live-shard.ts` and `scripts/e2e/write-spec-seconds.ts`, together with `live-shard.spec.ts` and `spec-durations.spec.ts`, are graph neighbors. The file content doesn't show how they use these globs.
- `docs/reference/root.md` is a documentation neighbor of this file.

## Notes
- Visual specs sit beside functional ones, so they are excluded by suffix (`!(*.visual|*.antibot)`) rather than by directory. Otherwise the gate would pick up screenshot comparisons, and a font update would look like an application regression.
- Only TypeScript specs are matched. The repo is TypeScript-only and `lint` enforces that, so a JavaScript spec is treated as an anomaly to fail on, not a case to support.
- The two homes are deliberate. The cross-cutting suite is central, and each domain's specs live inside the module so that deleting the folder removes them too.
- Changing a glob here also means keeping the `package.json` `--spec` strings in step, because they are duplicated by hand and only the unit spec guards them.
