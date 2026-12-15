---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: scripts/audit/
files: 40
updated: 2026-12-14T15:16:30.451469+00:00
---

# scripts/audit/

## Purpose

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

## Connected modules
```mermaid
flowchart LR
    m_scripts_audit["scripts/audit/"]
    m_docs_understand["docs/understand/<br/>31 files"]
    m_scripts["scripts/<br/>71 files"]
    m_scripts_e2e["scripts/e2e/<br/>34 files"]
    m_src["src/<br/>22 files"]
    m_src_app["src/app/<br/>31 files"]
    m_src_modules["src/modules/<br/>108 files"]
    m_src_modules_cart["src/modules/cart/<br/>89 files"]
    m_src_modules_locales["src/modules/locales/<br/>44 files"]
    m_src_modules_orders["src/modules/orders/<br/>65 files"]
    m_src_modules_payments["src/modules/payments/<br/>60 files"]
    m_src_ui["src/ui/<br/>58 files"]
    m_scripts_audit --- m_docs_understand
    m_scripts_audit --- m_scripts
    m_scripts_audit --- m_scripts_e2e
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

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs_understand|docs/understand/]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_e2e|scripts/e2e/]] · [[target-repo_src|src/]] · [[target-repo_src_app|src/app/]] · [[target-repo_src_modules|src/modules/]] · [[target-repo_src_modules_cart|src/modules/cart/]] · [[target-repo_src_modules_locales|src/modules/locales/]] · [[target-repo_src_modules_orders|src/modules/orders/]] · [[target-repo_src_modules_payments|src/modules/payments/]] · [[target-repo_src_ui|src/ui/]]

## Files
- `scripts/audit/RULES.md` — Every `scripts/audit/*/SKILL.md` starts with "read this file and follow it".
- `scripts/audit/accessibility-manual/SKILL.md` — name: accessibility-manual
- `scripts/audit/cast-honesty/SKILL.md` — name: cast-honesty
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
- `scripts/audit/silent-failures/SKILL.md` — name: silent-failures
- `scripts/audit/spec-drift/SKILL.md` — name: spec-drift
- `scripts/audit/spec-gaps/SKILL.md` — name: spec-gaps
- `scripts/audit/suite-bloat/SKILL.md` — name: suite-bloat
- `scripts/audit/test-honesty/SKILL.md` — name: test-honesty
- `scripts/audit/test-honesty/eslint.candidates.config.ts` — A report-only ESLint config for the `test-honesty` audit. It lists every `it`/`test` whose assertions are all weak, meaning they pass for almost any value. It is not part of the lint gate. The gate's own rules refuse a conditional, a missing and a duplicate-titled `expect`. This config is only run by `npm run audit:test-candidates`.
- `scripts/audit/tier-parity/run-tier-parity.ts` — Command-line entry point for the tier-parity check, run with `npm run audit:tier-parity` from the repo root. It prints the differences between neighbouring tiers that `tier-parity.yaml` does not explain. It is a report: it exits 0 whatever it finds.
- `scripts/audit/tier-parity/tier-parity.ts` — Reports how the files outside `src/modules/` differ between fork tiers. These files should be identical on every tier, apart from differences that `tier-parity.yaml` names with a reason. The script only reports and never edits a branch. It is run by `npm run audit:tier-parity` and cited by the ddd-drift audit. The paired frontend carries a byte-identical copy of this file.
- `scripts/audit/tier-parity/tier-parity.yaml` — Configuration for the tier-parity audit, read by `tier-parity.ts`. It defines the three tiers of the project (empty, core, shop) and lists the differences permitted between them. The rule is that files outside `src/modules/` must be identical on every tier, apart from what this file lists.
- `scripts/audit/ui-guidelines/SKILL.md` — name: ui-guidelines
- `scripts/audit/ui-guidelines/register.yaml` — A register that maps each UI-guideline rule (sourced from the "wig" numbered guidelines) to the single check that enforces it, or to the reason it is excluded. Every row is validated against the repo, so renaming a rule or deleting a spec makes the check fail. The audit reads it at its Step 0.
- `scripts/audit/unused-locale-keys/SKILL.md` — name: unused-locale-keys
- `scripts/audit/unused-locale-keys/report.ts` — A tsx CLI script, run via `npm run audit:locale-keys`, that prints every locale key nothing reads. It is a report, not a gate: it always exits 0 and edits nothing.
- `scripts/audit/unused-locale-keys/scan.ts` — Report-only audit that finds locale keys nothing in the app reads. Locale JSON files have no compiler, so dead or misplaced keys (leftovers from refactors, or never wired to a component) can only be found by reading the source. The module returns the findings, and `report.ts` prints them. Nothing is blocked by it, so it is deliberately permissive.

---
[[target-repo_INDEX|← target-repo index]]
