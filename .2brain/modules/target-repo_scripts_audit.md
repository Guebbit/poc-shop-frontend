---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: scripts/audit/
<<<<<<< HEAD
files: 40
updated: 2026-12-14T15:16:30.451469+00:00
=======
files: 39
updated: 2026-12-19T06:51:42.543182+00:00
>>>>>>> core
---

# scripts/audit/

## Purpose

<<<<<<< HEAD
`scripts/audit/` holds the repo's audit tooling. Most audits are agent skills (`<name>/SKILL.md`) that review the code for one kind of problem: comments, cast honesty, test honesty, spec drift, DDD drift, UI guidelines, design and accessibility review, and others. Some have deterministic helpers: scanners, reports and a citation checker. Shared ground rules are in `RULES.md`. Most helpers report findings and do not gate anything.

## Key parts

- **`RULES.md`** – The rules every audit skill's `SKILL.md` opens by pointing to ("read this file and follow it"). Rule 6 is the tripwire.
- **Skill-only audits** – `accessibility-manual`, `cast-honesty`, `comments`, `ddd-drift`, `silent-failures`, `spec-drift`, `spec-gaps`, `suite-bloat`, `test-honesty`, `ui-guidelines` and `unused-locale-keys` each have a `SKILL.md`. Some also ship helpers (below).
- **Tripwire** – `check-clean.ts` snapshots one or more repos (git state and content) before an audit and compares afterwards. It detects writes outside the audit's own run/report folder. `run-check-clean.ts` is the thin `tsx` CLI wrapper, so the unit test can import the logic.
- **`code-shape/`** – `SKILL.md`, the `large-by-design.yaml` allowlist (currently empty), and `scripts/shallow-candidates.ts`. The latter uses the TypeScript type checker to count shallow-code facts: few-user small functions, pure forwarders, unused optional parameters, files with one or two importers. `generate-shallow-candidates.ts` is the `npm run audit:shallow` entry point. It writes `shallow.json`. The counts feed the audit's judgement and do not decide verdicts.
- **`css-invasive/`** – `scan.ts` runs the automated invasive-CSS checks under one `css-allow` grammar. `report.ts` (`npm run audit:css`) prints hits as text or `--json`. The gate itself is the css-invasiveness cross-cutting spec.
- **`design-manual/`** – A design-review pipeline in `scripts/`:
  - Capture: `capture.ts` runs the module accessibility sweeps in capture mode via `npm run test:e2e:serial`. `capture-scope.ts` maps a scope to sweep specs and `capture-matrix.ts` picks which sizes, themes and locales to shoot. `capture-task.ts` provides the Cypress Node tasks. `bands.ts` and `stitch.ts` hold the pure scroll, band and tile math. `manifest.ts` defines and merges the manifests.
  - Plan: `plan.ts` and `plan-batches.ts` split the capture into reviewer-sized batches.
  - Check: `check.ts` and `check-report.ts` validate that each cited tile and `file:line` exists.
- **`tier-parity/`** – `tier-parity.ts` and `run-tier-parity.ts` (`npm run audit:tier-parity`) report undeclared differences in files outside `src/modules/` between the empty, core and shop tiers. `tier-parity.yaml` defines the tiers and the permitted differences. It always exits 0.
- **`test-honesty/eslint.candidates.config.ts`** – A report-only ESLint config that lists tests whose assertions are all weak (`npm run audit:test-candidates`). It is not part of the lint gate.
- **`ui-guidelines/register.yaml`** – Maps each UI-guideline rule to the one check that enforces it, or to the reason it is excluded. Rows are validated against the repo.
- **`unused-locale-keys/`** – `scan.ts` and `report.ts` (`npm run audit:locale-keys`) print locale keys nothing reads. They always exit 0.

## How it connects

- The design capture reuses the per-module Cypress accessibility sweeps and runs them through `npm run test:e2e:serial`. This ties it to the e2e tooling (`scripts/e2e/`).
- `tier-parity.ts` is cited by the ddd-drift audit. It compares files outside `src/modules/` across fork tiers.
- The audits scan the app (`src/`, `src/app/`, `src/modules/`, `src/ui/`) and its locale JSON files (`src/modules/locales/`). The code-shape script builds one TypeScript program over the app, the Vitest project and every Vue SFC script block.
- The helpers are exposed as `npm run audit:*` scripts defined at the repo root. Documentation under `docs/understand/` is among the connected modules.

## Where to start

- `RULES.md` – the contract every audit skill follows, including the tripwire.
- `code-shape/SKILL.md` or `design-manual/SKILL.md` – the clearest examples of an audit skill backed by deterministic helper scripts.
=======
`scripts/audit/` holds the repository's audit toolkit. Each audit is a `SKILL.md` that an agent follows, and the audits that need machine-computed facts have helper scripts beside them. The shared ground rules are in `RULES.md`, and every `SKILL.md` starts by telling the agent to read that file. Most scripts only report or count. The verdicts are left to the audit or to a person.

## Key parts

- **`RULES.md` and the tripwire** (`check-clean.ts`, `run-check-clean.ts`): `RULES.md` holds the rules every audit follows. Rule 6 is the tripwire. It snapshots each git repo before and after an audit and reports any write outside the audit's own run folder. It reports after the fact and does not prevent the write.
- **Audit skills** (`*/SKILL.md`): one per audit. They are accessibility-manual, cast-honesty, code-shape, comments, css-invasive, ddd-drift, design-manual, silent-failures, spec-drift, spec-gaps, suite-bloat, test-honesty, ui-guidelines and unused-locale-keys.
- **`code-shape/`**:
  - `scripts/shallow-candidates.ts` counts shallow-code facts using the TypeScript checker. It counts small functions with one or two users, pure forwarders, optional parameters no caller passes, and files with one or two importers.
  - `scripts/generate-shallow-candidates.ts` is the `npm run audit:shallow` runner. It builds the program, including Vue script blocks, and writes `shallow.json`.
  - `large-by-design.yaml` lists files that are allowed to be large.
- **`css-invasive/`**: `scan.ts` runs the automated invasive-CSS checks. It shares one gate and one `css-allow` grammar with the css-invasiveness cross-cutting spec. `report.ts` is the `npm run audit:css` CLI, with an optional `--json` mode.
- **`design-manual/scripts/`**: the screenshot-and-review pipeline.
  - Capture: `capture.ts` runs the module accessibility sweeps in capture mode. `capture-scope.ts` turns the scope argument into the sweep specs to run. `capture-matrix.ts` picks which sizes and themes to shoot.
  - Image processing: `bands.ts` handles scroll offsets and fixed bands. `stitch.ts` stitches viewport shots and cuts them into model-sized tiles. `capture-task.ts` provides the Cypress Node tasks that write the tiles and manifest rows.
  - Planning: `manifest.ts` defines the capture manifest. `plan-batches.ts` and `plan.ts` split the shots into reviewer-sized batches.
  - Checking: `check-report.ts` and `check.ts` verify that each tile and `file:line` citation in a findings report resolves.
- **`test-honesty/eslint.candidates.config.ts`**: a report-only ESLint config that flags tests whose assertions are all weak. It runs through `npm run audit:test-candidates` and is not part of the lint gate.
- **`tier-parity/`**: `tier-parity.ts` and `run-tier-parity.ts` check that files outside `src/modules/` match across fork tiers, except for differences the tier-parity config explains. It is report-only, and the ddd-drift audit cites it.
- **`ui-guidelines/register.yaml`**: maps each numbered guideline (`wig:N`) to the mechanism that enforces it. `tests/cross-cutting/ui-guidelines-register.spec.ts` checks every row against the repo.
- **`unused-locale-keys/`**: `scan.ts` finds locale keys that nothing reads by scanning source text. `report.ts` is the `npm run audit:locale-keys` CLI. It always exits 0.

## How it connects

- **Repository root and `scripts/`**: every runner is a `tsx` script exposed as an `npm run audit:*` command. The tripwire works on the repo's git state.
- **`scripts/e2e/`**: `design-manual` capture reuses the module accessibility sweeps and runs them through `npm run test:e2e:serial`. The Cypress tasks in `capture-task.ts` write the tiles and manifest.
- **`src/` and `src/modules/`**: the audits read application source. `tier-parity` explicitly leaves `src/modules/` out of its comparison. The design capture's sweeps cover module routes, and `unused-locale-keys` scans source against locale JSON (`src/modules/locales/`).
- **Cross-cutting specs**: some scripts share a gate with specs outside this directory, namely the css-invasiveness spec and the ui-guidelines register spec.

## Where to start

- `RULES.md`: the rules every audit follows, including the tripwire.
- `code-shape/SKILL.md`, or any other `SKILL.md`. It shows how an audit pairs its instructions with a helper script such as `shallow-candidates.ts`.
>>>>>>> core

## Connected modules
```mermaid
flowchart LR
    m_scripts_audit["scripts/audit/"]
<<<<<<< HEAD
    m_docs_understand["docs/understand/<br/>31 files"]
    m_scripts["scripts/<br/>71 files"]
    m_scripts_e2e["scripts/e2e/<br/>34 files"]
    m_src["src/<br/>22 files"]
    m_src_app["src/app/<br/>31 files"]
    m_src_modules["src/modules/<br/>108 files"]
    m_src_modules_cart["src/modules/cart/<br/>89 files"]
=======
    m_scripts["scripts/<br/>25 files"]
    m_scripts_e2e["scripts/e2e/<br/>34 files"]
    m_scripts_lighthouse["scripts/lighthouse/<br/>13 files"]
    m_scripts_mutation["scripts/mutation/<br/>10 files"]
    m_src["src/<br/>28 files"]
    m_src_modules_account["src/modules/account/<br/>99 files"]
>>>>>>> core
    m_src_modules_locales["src/modules/locales/<br/>44 files"]
    m_src_modules_orders["src/modules/orders/<br/>65 files"]
    m_src_modules_payments["src/modules/payments/<br/>60 files"]
    m_src_ui["src/ui/<br/>58 files"]
    m_scripts_audit --- m_docs_understand
    m_scripts_audit --- m_scripts
    m_scripts_audit --- m_scripts_e2e
<<<<<<< HEAD
=======
    m_scripts_audit --- m_scripts_lighthouse
    m_scripts_audit --- m_scripts_mutation
>>>>>>> core
    m_scripts_audit --- m_src
    m_scripts_audit --- m_src_app
    m_scripts_audit --- m_src_modules
    m_scripts_audit --- m_src_modules_cart
    m_scripts_audit --- m_src_modules_locales
    m_scripts_audit --- m_src_modules_orders
    m_scripts_audit --- m_src_modules_payments
    m_scripts_audit --- m_src_ui
    style m_scripts_audit stroke-width:3px
```

<<<<<<< HEAD
[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs_understand|docs/understand/]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_e2e|scripts/e2e/]] · [[target-repo_src|src/]] · [[target-repo_src_app|src/app/]] · [[target-repo_src_modules|src/modules/]] · [[target-repo_src_modules_cart|src/modules/cart/]] · [[target-repo_src_modules_locales|src/modules/locales/]] · [[target-repo_src_modules_orders|src/modules/orders/]] · [[target-repo_src_modules_payments|src/modules/payments/]] · [[target-repo_src_ui|src/ui/]]
=======
[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_e2e|scripts/e2e/]] · [[target-repo_scripts_lighthouse|scripts/lighthouse/]] · [[target-repo_scripts_mutation|scripts/mutation/]] · [[target-repo_src|src/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_locales|src/modules/locales/]] · [[target-repo_src_ui_organisms|src/ui/organisms/]]
>>>>>>> core

## Files
- `scripts/audit/RULES.md` — Every `scripts/audit/*/SKILL.md` starts with "read this file and follow it".
- `scripts/audit/accessibility-manual/SKILL.md` — name: accessibility-manual
- `scripts/audit/cast-honesty/SKILL.md` — name: cast-honesty
<<<<<<< HEAD
- `scripts/audit/check-clean.ts` — The audit "tripwire" (rule 6 of `scripts/audit/RULES.md`): it detects whether an audit wrote anything outside its own run/report folder. It takes a git-and-content snapshot of one or more repos before the audit and compares it afterwards. The logic lives here, apart from the CLI wrapper, so the unit test can import it without running it.
- `scripts/audit/code-shape/SKILL.md` — name: code-shape
- `scripts/audit/code-shape/large-by-design.yaml` — An allowlist of files that the code-shape audit's Large Class step skips because their size is intentional. Each entry is a repo-relative path plus the reason one job needs that many lines. It currently contains no entries.
- `scripts/audit/code-shape/scripts/generate-shallow-candidates.ts` — A CLI entry script (`npm run audit:shallow -- --out <dir> [path...]`) for the `code-shape` audit. It builds one TypeScript program covering the app, the Vitest project and every Vue SFC's script block, runs `findShallowCandidates` over it, and writes the result to `<out>/shallow.json`. It is kept separate from `shallow-candidates.ts` so that file's unit test can import the counting logic without triggering this script's side effects.
- `scripts/audit/code-shape/scripts/shallow-candidates.ts` — Counts the facts the `code-shape` audit uses to judge shallow code: small functions with one or two users, pure forwarders, optional parameters no caller passes, and files with one or two importers. It only produces counts; verdicts belong to the audit itself (`scripts/audit/code-shape/SKILL.md`). It is built on the TypeScript type checker rather than text search, so import aliases, re-exports, `obj.fn` reads off `{ fn }` objects, and destructured names resolve to the single function they name.
- `scripts/audit/comments/SKILL.md` — name: comments
- `scripts/audit/css-invasive/SKILL.md` — name: css-invasive
- `scripts/audit/css-invasive/report.ts` — CLI entry point for `npm run audit:css`. It runs the invasive-CSS scan and prints every hit, either as a human-readable report or, with `--json`, as a single JSON document that an agent can use to plan fixes. It is a reporting tool and not a gate: the gate is the css-invasiveness cross-cutting spec.
- `scripts/audit/css-invasive/scan.ts` — The invasive-CSS scanner behind `npm run audit:css` and the css-invasiveness cross-cutting spec. It runs all automated checks in one module so they share one gate and one `css-allow` grammar. Three readers feed a single list of findings:
- `scripts/audit/ddd-drift/SKILL.md` — name: ddd-drift
- `scripts/audit/design-manual/SKILL.md` — name: design-manual
- `scripts/audit/design-manual/scripts/bands.ts` — Browser-safe arithmetic shared by the design capture's two halves: where to scroll when shooting a tall page, and which fixed-position elements count as repeating "bands" to cut out. It exists as a separate module because `design-capture.ts` runs in the browser bundle, while the stitching half needs `pngjs`, which can't load there. The file is pure: no Cypress, DOM, disk, or image library.
- `scripts/audit/design-manual/scripts/capture-matrix.ts` — Pure function module that decides which screenshots ("shots") a sweep case or action-table row becomes in capture mode. A full cross-product of every case at every size in both themes would produce twice what a reviewer can read, so each rule here picks only the sizes, themes and locales that show something. It has no Cypress or disk dependencies; the sweep calls it once per case at collection time.
- `scripts/audit/design-manual/scripts/capture-scope.ts` — Turns the scope argument a person typed into the list of Cypress sweep specs the design-manual capture will run. The capture reuses the existing per-module accessibility sweeps (which already hold routes, roles and `prepare` steps), so a scope is only a choice of which specs to run. The file is pure: the file system and git state are passed in, so tests can stub both.
- `scripts/audit/design-manual/scripts/capture-task.ts` — The Node half of `cy.captureDesign()`. The browser can't read the screenshots Cypress wrote or write new files, so this module provides the two Cypress tasks that do it: stitching viewport shots into model-sized tiles, and recording manifest rows for each shot.
- `scripts/audit/design-manual/scripts/capture.ts` — CLI script (`npm run audit:design:capture -- [scope]`) that photographs the app for the design review. It runs the module accessibility sweeps in capture mode via `npm run test:e2e:serial`, then merges the rows each spec wrote into a single manifest file in `CAPTURE_DIR`. The scope is empty (everything), `shell`, a module, a path, or `--diff`.
- `scripts/audit/design-manual/scripts/check-report.ts` — The deterministic citation check of the design review. A design verdict has no oracle, but a citation does: the tile must exist and the cited line must exist. This module validates a markdown findings report against injected sources and returns the failures. It is pure (no I/O); `check.ts` is the CLI wrapper.
- `scripts/audit/design-manual/scripts/check.ts` — A CLI script (`npm run audit:design:check -- <SCOPE>`) that validates the citations in a design review report. It loads the report and the capture manifest, then prints every row whose tile or `file:line` reference doesn't resolve. It exits 1 on any failure so the calling skill can drop the failing rows and count them.
- `scripts/audit/design-manual/scripts/manifest.ts` — Defines the manifest of one design capture: what was shot, from which commit, at which sizes. The capture (Cypress Node tasks) writes it, and the batch planner and citation check read it. The file is mostly pure types, plus one function (`mergeManifests`) that joins the partial manifests the specs of a run produce.
- `scripts/audit/design-manual/scripts/plan-batches.ts` — Pure planner that splits a design capture into batches small enough for a single reviewer's context. It groups shots by module and case, then packs cases into batches under an image-token ceiling and a tile-count ceiling. File reading and writing is left to the CLI in `plan.ts`.
- `scripts/audit/design-manual/scripts/plan.ts` — CLI entry point (`npm run audit:design:plan -- [scope]`, run via `tsx`) that plans the review batches for the most recent design capture. It reads the capture's manifest file, filters the shots by an optional scope, delegates batching to `planBatches`, writes a batches file next to the manifest and prints a one-line summary per batch.
- `scripts/audit/design-manual/scripts/stitch.ts` — The pure half of the design capture pipeline. A long page cannot be shot in one frame, and a model shrinks images that are too large. This file therefore stitches viewport shots into one tall page image and cuts that image into overlapping tiles. It has no Cypress, browser, or disk dependencies. It works on `pngjs` `PNG` buffers only.
- `scripts/audit/run-check-clean.ts` — Executable entry point (`#!/usr/bin/env tsx`) for the audit tripwire described in `scripts/audit/RULES.md`, rule 6. It is a thin wrapper that forwards command-line arguments to the real logic in `check-clean.ts` and uses the result as the process exit code.
=======
- `scripts/audit/check-clean.ts` — The audit "tripwire" (rule 6 of `scripts/audit/RULES.md`). It reports whether an audit wrote anything outside its own run folder. It records a snapshot of each git repo before the audit and compares it with a second snapshot afterwards. It is kept separate from the runner so its unit test can import it without running it.
- `scripts/audit/code-shape/SKILL.md` — name: code-shape
- `scripts/audit/code-shape/large-by-design.yaml` — An allowlist of files that are intentionally large. The code-shape audit's Large Class step skips every file listed here. Each entry is meant to pair a repo-relative path with the reason one job needs that many lines.
- `scripts/audit/code-shape/scripts/generate-shallow-candidates.ts` — Executable `tsx` script (`npm run audit:shallow -- --out <dir> [path...]`) that runs the `code-shape` audit's shallow-candidate analysis and writes the result to `<out>/shallow.json`. It builds one TypeScript program covering the app, the Vitest project, and every `.vue` file's script block, then hands it to `findShallowCandidates`. It is kept apart from `shallow-candidates.ts` so that file's unit test can import the counting logic without running this script.
- `scripts/audit/code-shape/scripts/shallow-candidates.ts` — Computes the raw facts the `code-shape` audit uses to judge shallow code: small functions with one or two users, pure forwarders, optional parameters no caller passes, and files with one or two importers. It only counts; every verdict belongs to the audit (`scripts/audit/code-shape/SKILL.md`). It is built on the TypeScript checker rather than text search, so import aliases, re-exports, `obj.fn` reads off `{ fn }` objects and destructured names each resolve to the one function they name. Vue SFCs are handled through virtual sources the generator builds.
- `scripts/audit/comments/SKILL.md` — name: comments
- `scripts/audit/css-invasive/SKILL.md` — name: css-invasive
- `scripts/audit/css-invasive/report.ts` — A `tsx` CLI (`npm run audit:css`) that runs the invasive-CSS scan and prints every hit. By default it prints a human-readable report. With `--json` it prints one JSON document, so an agent can plan fixes from it. It exits 0 after a completed scan, because the real gate is the css-invasiveness cross-cutting spec, not this script.
- `scripts/audit/css-invasive/scan.ts` — The invasive-CSS scanner behind `npm run audit:css` and the css-invasiveness cross-cutting spec. It runs every automated check in one module so they share a single gate and a single `css-allow` grammar. Three readers feed one list of findings:
- `scripts/audit/ddd-drift/SKILL.md` — name: ddd-drift
- `scripts/audit/design-manual/SKILL.md` — name: design-manual
- `scripts/audit/design-manual/scripts/bands.ts` — Browser-safe, pure arithmetic shared by the design capture. It decides which scroll offsets to shoot for a page and which `position: fixed` elements count as repeating top/bottom "bands". It exists separately because `design-capture.ts` runs in the browser bundle, while the stitcher needs `pngjs`, which can't load there. The file has no Cypress, DOM, disk or image-library dependency.
- `scripts/audit/design-manual/scripts/capture-matrix.ts` — A pure function module that decides which screenshots ("shots") each sweep case or action-table row becomes in capture mode. A full cross-product of cases × sizes × themes would produce more images than a reviewer can read, so each rule picks only the sizes and themes that show something useful. It has no Cypress and no disk access. The sweep calls it once per case at collection time.
- `scripts/audit/design-manual/scripts/capture-scope.ts` — Turns the scope argument a person typed for the design-manual capture into the list of accessibility-sweep spec files to run. The capture reuses the existing module a11y sweeps, which already hold every route, role and `prepare` step, so a scope only selects which specs run. The file is pure: file-system and git information are passed in, so tests can stub both.
- `scripts/audit/design-manual/scripts/capture-task.ts` — The Node half of `cy.captureDesign()`. The browser can't read the screenshots Cypress wrote or write tiles, so this file provides the two Cypress task implementations: one stitches viewport shots into model-sized tiles, the other records a manifest row per shot.
- `scripts/audit/design-manual/scripts/capture.ts` — CLI entry script (`npm run audit:design:capture -- [scope]`) that photographs the app for the design review. It runs the module accessibility sweeps in capture mode through `npm run test:e2e:serial`, then merges the rows each spec wrote into a single manifest file (`manifest`) in `CAPTURE_DIR`. Each run replaces the previous one whole, and the manifest records which scope it covers.
- `scripts/audit/design-manual/scripts/check-report.ts` — Pure, deterministic citation checker for design-review findings reports. A design verdict can't be machine-verified, but its citations can: the tile must be in the manifest and on disk, and the `file:line` must point at a real line. This file parses the markdown findings tables and reports every citation that doesn't hold. `check.ts` is the CLI wrapper around it.
- `scripts/audit/design-manual/scripts/check.ts` — CLI script behind `npm run audit:design:check -- <SCOPE>`. It checks the citations in a design review report. For each row, it verifies that the referenced screenshot tile and the `file:line` reference both resolve. It prints the rows that fail and exits non-zero, so the calling skill can drop those rows and count them.
- `scripts/audit/design-manual/scripts/manifest.ts` — Defines the manifest of one design capture: what was shot, from which commit, and at which sizes. The capture (Cypress Node tasks) writes it. The batch planner and the citation check read it. The file holds only types, two directory constants, and the `mergeManifests` function, which combines the parts of one run.
- `scripts/audit/design-manual/scripts/plan-batches.ts` — Pure planner that splits a design capture (a list of screenshot "shots", each with tiles) into batches small enough for one reviewer's context. The file-reading/writing CLI lives separately in `plan.ts`; this module does no I/O.
- `scripts/audit/design-manual/scripts/plan.ts` — CLI entry point (`npm run audit:design:plan -- [scope]`, run via `tsx`) that plans the review batches for the most recent design capture. It reads the capture's manifest file, filters the shots by an optional scope, delegates batching to `planBatches`, writes the batches file next to the manifest and prints a summary line per batch.
- `scripts/audit/design-manual/scripts/stitch.ts` — The pure half of the design capture pipeline. A long page can't be shot in one frame, and a vision model shrinks images that are too large. This module therefore computes how the page is stitched from viewport shots and then cut into model-friendly tiles. It uses no Cypress, browser, or disk access. It only operates on `pngjs` `PNG` buffers.
- `scripts/audit/run-check-clean.ts` — Executable entry point (`#!/usr/bin/env tsx`) for the audit tripwire described in `scripts/audit/RULES.md`, rule 6. It forwards command-line arguments to `main` in `check-clean.ts` and uses the return value as the process exit code. It reports a write after the fact; it does not prevent one.
>>>>>>> core
- `scripts/audit/silent-failures/SKILL.md` — name: silent-failures
- `scripts/audit/spec-drift/SKILL.md` — name: spec-drift
- `scripts/audit/spec-gaps/SKILL.md` — name: spec-gaps
- `scripts/audit/suite-bloat/SKILL.md` — name: suite-bloat
- `scripts/audit/test-honesty/SKILL.md` — name: test-honesty
<<<<<<< HEAD
- `scripts/audit/test-honesty/eslint.candidates.config.ts` — A report-only ESLint config for the `test-honesty` audit. It lists every `it`/`test` whose assertions are all weak, meaning they pass for almost any value. It is not part of the lint gate. The gate's own rules refuse a conditional, a missing and a duplicate-titled `expect`. This config is only run by `npm run audit:test-candidates`.
- `scripts/audit/tier-parity/run-tier-parity.ts` — Command-line entry point for the tier-parity check, run with `npm run audit:tier-parity` from the repo root. It prints the differences between neighbouring tiers that `tier-parity.yaml` does not explain. It is a report: it exits 0 whatever it finds.
- `scripts/audit/tier-parity/tier-parity.ts` — Reports how the files outside `src/modules/` differ between fork tiers. These files should be identical on every tier, apart from differences that `tier-parity.yaml` names with a reason. The script only reports and never edits a branch. It is run by `npm run audit:tier-parity` and cited by the ddd-drift audit. The paired frontend carries a byte-identical copy of this file.
- `scripts/audit/tier-parity/tier-parity.yaml` — Configuration for the tier-parity audit, read by `tier-parity.ts`. It defines the three tiers of the project (empty, core, shop) and lists the differences permitted between them. The rule is that files outside `src/modules/` must be identical on every tier, apart from what this file lists.
=======
- `scripts/audit/test-honesty/eslint.candidates.config.ts` — A report-only ESLint config for the `test-honesty` audit. It flags every `it(...)`/`test(...)` whose assertions are all weak, meaning matchers that pass for almost any value. It is not part of the lint gate and runs only via `npm run audit:test-candidates`. The gate's own rules refuse a conditional, a missing and a duplicate-titled `expect`.
- `scripts/audit/tier-parity/run-tier-parity.ts` — Command-line entry point for the tier-parity check, run with `npm run audit:tier-parity` from the repo root. It prints the differences between neighbouring tiers that the tier-parity config does not explain. It is a report, not a gate.
- `scripts/audit/tier-parity/tier-parity.ts` — Checks that the files outside `src/modules/` are the same on every fork tier, except for differences that the tier-parity config names with a reason. It only reports. It never edits a branch. It runs through `npm run audit:tier-parity` and is cited by the ddd-drift audit. The paired frontend carries a byte-identical copy of this file.
>>>>>>> core
- `scripts/audit/ui-guidelines/SKILL.md` — name: ui-guidelines
- `scripts/audit/ui-guidelines/register.yaml` — A register that maps each UI-guideline rule (sourced from the "wig" numbered guidelines) to the single check that enforces it, or to the reason it is excluded. Every row is validated against the repo, so renaming a rule or deleting a spec makes the check fail. The audit reads it at its Step 0.
- `scripts/audit/unused-locale-keys/SKILL.md` — name: unused-locale-keys
<<<<<<< HEAD
- `scripts/audit/unused-locale-keys/report.ts` — A tsx CLI script, run via `npm run audit:locale-keys`, that prints every locale key nothing reads. It is a report, not a gate: it always exits 0 and edits nothing.
- `scripts/audit/unused-locale-keys/scan.ts` — Report-only audit that finds locale keys nothing in the app reads. Locale JSON files have no compiler, so dead or misplaced keys (leftovers from refactors, or never wired to a component) can only be found by reading the source. The module returns the findings, and `report.ts` prints them. Nothing is blocked by it, so it is deliberately permissive.
=======
- `scripts/audit/unused-locale-keys/report.ts` — A small CLI entry point (run via `npm run audit:locale-keys`, using `tsx`) that prints every locale key that nothing reads. It is a report, not a gate: it always exits 0 and edits nothing.
- `scripts/audit/unused-locale-keys/scan.ts` — Report-only audit that finds locale keys nothing in the app reads: dead leftovers from refactors, or keys never wired to a component. Locale JSON has no compiler, so this scans the source text. It never blocks anything, and `report.ts` prints its result.
>>>>>>> core

---
[[target-repo_INDEX|← target-repo index]]
