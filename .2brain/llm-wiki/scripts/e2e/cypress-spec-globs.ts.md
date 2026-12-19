---
source: scripts/e2e/cypress-spec-globs.ts
generated_at: 2026-12-19T10:50:28.880597+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/cypress-spec-globs.ts

## Purpose
Single source of truth for where Cypress spec files live. Several consumers need to agree on the spec set but can't share each other's code. This file defines the globs once, so a mismatch can't silently schedule fewer specs than intended or leave a spec outside Cypress's `specPattern`.

## Key elements
- `FUNCTIONAL_SPEC_GLOBS`: the specs the default gate runs (`npm run test:e2e` and its serial and live siblings). It covers `tests/e2e/specs/**` and `src/modules/*/tests/e2e/**`, and it excludes antibot specs (`*.antibot` suffix). In module folders it also excludes `*.visual`.
- `VISUAL_SPEC_GLOBS`: `src/modules/*/tests/e2e/**/*.visual.cy.ts`. This is the pixel-diff suite. It sits outside `npm run complete` because screenshots depend on the machine that recorded them, so it works as a report and not a gate.
- `ANTIBOT_SPEC_GLOBS`: `*.antibot.cy.ts` specs in both the central and per-module locations. They need a backend booted with a human-challenge provider.
- `ALL_SPEC_GLOBS`: the union of the three lists above. It is the pattern for every spec Cypress may run.

## Relationships
- `cypress.config.ts` uses the constants for `specPattern`, which should be `ALL_SPEC_GLOBS`.
- `eslint.config.ts` uses them to decide which parser claims a file.
- `scripts/e2e/run-shards.ts` uses them for what the default gate schedules.
- `scripts/e2e/print-live-shard.ts`, `touched-specs.ts` and `write-spec-seconds.ts` sit next to it in the e2e scripts. The header comment only names `run-shards.ts` as a reader, so don't assume they import the constants.
- `tests/unit/scripts/e2e/cypress-spec-globs.spec.ts` is the unit spec for these constants. `live-shard.spec.ts` and `spec-durations.spec.ts` are the other unit specs in the same folder.

## Notes
- Cypress intersects `--spec` with `specPattern`. A spec outside the pattern can't be run even when named explicitly. A glob that is too shallow schedules fewer specs while the run still shows green.
- The `--spec` arguments in `package.json` can't import anything, so they are duplicated by hand. According to the header comment, the cypress-spec-globs unit spec asserts that those strings resolve to the same files as these constants.
- Visual specs sit beside the functional ones so each module owns its baselines. They are excluded by suffix, not by directory. Without the exclusion, a font update would look like an application regression.
- Antibot specs run in their own shard against their own backend (`antibot-backend.ts`). The challenge provider changes what every signup and login asks for, so the plain specs can't share it.
- Only TypeScript Cypress specs (the `.cy.ts` suffix) are matched. The repo is TypeScript-only and lint enforces that, so a JavaScript spec file is treated as an anomaly.
- There are two homes on purpose. The cross-cutting suite lives centrally, and each domain's specs live inside the domain so that deleting the folder removes them too.
