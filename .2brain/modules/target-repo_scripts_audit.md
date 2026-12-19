---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: scripts/audit/
files: 40
updated: 2026-12-19T12:37:11.036658+00:00
---

# scripts/audit/

## Purpose

`scripts/audit/` holds the repo's audit system. Each audit is a `SKILL.md` that an agent follows, such as code-shape, comments, test-honesty, ddd-drift or spec-drift. Some audits also have deterministic helpers: scanners, reports, planners and checkers. The helpers produce facts, counts and citation checks. Verdicts stay with the audit skills. Most helpers are report-only tools and not gates.

## Key parts

- **`RULES.md`**: the shared rules. Every `*/SKILL.md` starts with "read this file and follow it". Rule 6 is the "tripwire".
- **`check-clean.ts` and `run-check-clean.ts`**: the tripwire. It snapshots one or more git repos before an audit and compares them afterwards. This detects any write outside the audit's own run folder. The logic is kept separate from the CLI wrapper so tests can import it.
- **`code-shape/`**: the skill, `large-by-design.yaml` (an allowlist of files exempt from the "Large Class" step), and `scripts/` with `shallow-candidates.ts` and `generate-shallow-candidates.ts`. They count shallow-code facts using the TypeScript type checker (`npm run audit:shallow`).
- **`css-invasive/`**: `scan.ts` is the scanner behind `npm run audit:css` and the css-invasiveness cross-cutting spec. `report.ts` prints hits as text or `--json`.
- **`design-manual/`**: a screenshot-based design review pipeline in `scripts/`.
  - Capture: `capture.ts`, `capture-scope.ts`, `capture-matrix.ts`, `capture-task.ts`, `bands.ts` and `stitch.ts`. They run the module accessibility sweeps in capture mode and stitch and tile the shots.
  - Planning and checking: `manifest.ts`, `plan.ts` and `plan-batches.ts` plan reviewer batches. `check.ts` and `check-report.ts` verify that cited tiles and `file:line` references exist.
- **`tier-parity/`**: `tier-parity.ts`, `run-tier-parity.ts` and `tier-parity.yaml`. They report differences between fork tiers (`main`, `core`, `demo-shop`) outside `src/modules/` that the YAML doesn't explain.
- **`test-honesty/eslint.candidates.config.ts`**: a report-only ESLint config that lists tests whose assertions are all weak (`npm run audit:test-candidates`).
- **`ui-guidelines/register.yaml`**: maps each Web Interface Guidelines rule to the mechanism that enforces it. `tests/cross-cutting/ui-guidelines-register.spec.ts` checks it against the repo.
- **`unused-locale-keys/`**: `scan.ts` and `report.ts` find locale keys that nothing reads (`npm run audit:locale-keys`).
- **Skill-only audits** (`SKILL.md` only): accessibility-manual, cast-honesty, comments, ddd-drift, silent-failures, spec-drift, spec-gaps, suite-bloat.

## How it connects

- **Repository root / `scripts/`**: the audits are exposed as `npm run audit:*` scripts. The tools are `tsx` CLIs, and `run-check-clean.ts` is an executable `tsx` entry point.
- **`scripts/e2e/` and `src/modules/`**: the design-manual capture runs the existing per-module Cypress accessibility sweeps through `npm run test:e2e:serial`. Those sweeps hold the routes, roles and `prepare` steps.
- **`src/`, `src/ui/` and `src/modules/*`**: the audits read these as their subject. The CSS scanner, shallow-candidate finder and locale-key scan inspect source, styles and locale JSON. The tier-parity audit deliberately excludes `src/modules/`.
- **`docs/understand/`**: this is a graph neighbour. The files here don't show what the link is.
- **`tests/`**: the cross-cutting specs for css-invasiveness and the UI-guidelines register check these audits' data. The `tests/support` directory is in the shallow-candidate scan's default scope.
- **ddd-drift**: it cites the tier-parity audit.

## Where to start

- `RULES.md`: the shared contract every audit follows, including the tripwire.
- `code-shape/SKILL.md`, or a smaller skill such as `comments/SKILL.md`: shows how a skill is paired with its deterministic helpers.

## Connected modules
```mermaid
flowchart LR
    m_scripts_audit["scripts/audit/"]
    m_docs_understand["docs/understand/<br/>31 files"]
    m_scripts["scripts/<br/>79 files"]
    m_scripts_e2e["scripts/e2e/<br/>35 files"]
    m_src["src/<br/>22 files"]
    m_src_modules["src/modules/<br/>125 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_api_keys["src/modules/api-keys/<br/>21 files"]
    m_src_modules_cart["src/modules/cart/<br/>89 files"]
    m_src_modules_delivery["src/modules/delivery/<br/>30 files"]
    m_src_modules_inventory["src/modules/inventory/<br/>46 files"]
    m_src_modules_locales["src/modules/locales/<br/>44 files"]
    m_src_modules_observability["src/modules/observability/<br/>36 files"]
    m_src_modules_orders["src/modules/orders/<br/>65 files"]
    m_src_modules_payments["src/modules/payments/<br/>61 files"]
    m_src_modules_products["src/modules/products/<br/>70 files"]
    m_scripts_audit --- m_docs_understand
    m_scripts_audit --- m_scripts
    m_scripts_audit --- m_scripts_e2e
    m_scripts_audit --- m_src
    m_scripts_audit --- m_src_modules
    m_scripts_audit --- m_src_modules_account
    m_scripts_audit --- m_src_modules_api_keys
    m_scripts_audit --- m_src_modules_cart
    m_scripts_audit --- m_src_modules_delivery
    m_scripts_audit --- m_src_modules_inventory
    m_scripts_audit --- m_src_modules_locales
    m_scripts_audit --- m_src_modules_observability
    m_scripts_audit --- m_src_modules_orders
    m_scripts_audit --- m_src_modules_payments
    m_scripts_audit --- m_src_modules_products
    style m_scripts_audit stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs_understand|docs/understand/]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_e2e|scripts/e2e/]] · [[target-repo_src|src/]] · [[target-repo_src_modules|src/modules/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_api-keys|src/modules/api-keys/]] · [[target-repo_src_modules_cart|src/modules/cart/]] · [[target-repo_src_modules_delivery|src/modules/delivery/]] · [[target-repo_src_modules_inventory|src/modules/inventory/]] · [[target-repo_src_modules_locales|src/modules/locales/]] · [[target-repo_src_modules_observability|src/modules/observability/]] · [[target-repo_src_modules_orders|src/modules/orders/]] · [[target-repo_src_modules_payments|src/modules/payments/]] · … and 8 more

## Files
- `scripts/audit/RULES.md` — Every `scripts/audit/*/SKILL.md` starts with "read this file and follow it".
- `scripts/audit/accessibility-manual/SKILL.md` — name: accessibility-manual
- `scripts/audit/cast-honesty/SKILL.md` — name: cast-honesty
- `scripts/audit/check-clean.ts` — The audit "tripwire" (rule 6 of `scripts/audit/RULES.md`). It detects whether an audit wrote anything outside its own run folder. It takes a snapshot of one or more git repos before the audit and compares it afterwards. The logic lives apart from the CLI wrapper (`run-check-clean.ts`) so the unit test can import it without running it.
- `scripts/audit/code-shape/SKILL.md` — name: code-shape
- `scripts/audit/code-shape/large-by-design.yaml` — An allowlist of files that the code-shape audit's "Large Class" step should skip because they are large on purpose. Each entry is a repo-relative path plus the reason one job needs that many lines.
- `scripts/audit/code-shape/scripts/generate-shallow-candidates.ts` — A `tsx` CLI script that runs the `code-shape` audit's shallow-candidate detection over the repo and writes the result to `<out>/shallow.json`. It builds a single TypeScript program that includes Vue SFC script blocks, then hands it to `findShallowCandidates`. It is run with `npm run audit:shallow -- --out <dir> [path...]`. The default scope is `src scripts tests/support`.
- `scripts/audit/code-shape/scripts/shallow-candidates.ts` — Counts the facts the `code-shape` audit uses to judge shallow code: small functions with one or two users, pure forwarders, optional parameters no caller passes, and files with one or two importers. It only produces counts; verdicts belong to the audit itself (`scripts/audit/code-shape/SKILL.md`). It is built on the TypeScript type checker rather than text search, so import aliases, re-exports, `obj.fn` reads off `{ fn }` objects, and destructured names resolve to the single function they name.
- `scripts/audit/comments/SKILL.md` — name: comments
- `scripts/audit/css-invasive/SKILL.md` — name: css-invasive
- `scripts/audit/css-invasive/report.ts` — CLI entry point for `npm run audit:css`. It runs the invasive-CSS scan and prints every hit, either as a human-readable report or, with `--json`, as a single JSON document that an agent can use to plan fixes. It is a reporting tool and not a gate: the gate is the css-invasiveness cross-cutting spec.
- `scripts/audit/css-invasive/scan.ts` — The invasive-CSS scanner behind `npm run audit:css` and the css-invasiveness cross-cutting spec. It gathers every automated check into one module so they share one gate, one `css-allow` grammar and one report. Three readers feed a single list of findings:
- `scripts/audit/ddd-drift/SKILL.md` — name: ddd-drift
- `scripts/audit/design-manual/SKILL.md` — name: design-manual
- `scripts/audit/design-manual/scripts/bands.ts` — Browser-safe arithmetic shared by the design capture's two halves: where to scroll when shooting a tall page, and which fixed-position elements count as repeating "bands" to cut out. It exists as a separate module because `design-capture.ts` runs in the browser bundle, while the stitching half needs `pngjs`, which can't load there. The file is pure: no Cypress, DOM, disk, or image library.
- `scripts/audit/design-manual/scripts/capture-matrix.ts` — Pure function module that decides which screenshots ("shots") a sweep case or action-table row becomes in capture mode. A full cross-product of every case at every size in both themes would produce twice what a reviewer can read, so each rule here picks only the sizes, themes and locales that show something. It has no Cypress or disk dependencies; the sweep calls it once per case at collection time.
- `scripts/audit/design-manual/scripts/capture-scope.ts` — Turns the scope argument a person typed into the list of Cypress sweep specs the design-manual capture runs. The capture reuses the existing module accessibility sweeps, which already hold every route, role and `prepare` step, so a scope is only a choice of which specs to run. The file is pure: the file system and git state are passed in, so tests can substitute both.
- `scripts/audit/design-manual/scripts/capture-task.ts` — The Node half of `cy.captureDesign()`. The browser can't read the screenshots Cypress wrote or write tiles. This file therefore provides two functions that run as `cy.task`s: one stitches viewport shots into model-sized tiles, and one keeps the manifest rows.
- `scripts/audit/design-manual/scripts/capture.ts` — A CLI script (`npm run audit:design:capture -- [scope]`) that "photographs" the app for the design review. It runs the module accessibility sweeps in capture mode through `npm run test:e2e:serial`, collects the rows each spec wrote, and merges them into a single `manifest.json` in `CAPTURE_DIR`. The scope can be empty (everything), `shell`, a module, a path, or `--diff`.
- `scripts/audit/design-manual/scripts/check-report.ts` — The deterministic citation check of the design review. A design verdict has no oracle, but a citation does: the tile must exist and the cited line must exist. This module validates a markdown findings report against injected sources and returns the failures. It is pure (no I/O); `check.ts` is the CLI wrapper.
- `scripts/audit/design-manual/scripts/check.ts` — CLI script behind `npm run audit:design:check -- <SCOPE>`. It checks the citations in a design review. It verifies that each row's screenshot tile and `file:line` reference resolves, prints every row that doesn't, and exits 1 on any failure. The review skill can then drop those rows and count them.
- `scripts/audit/design-manual/scripts/manifest.ts` — Defines the manifest of one design capture: what was shot, from which commit, at which sizes. The capture (Cypress Node tasks) writes it, and the batch planner and citation check read it. The file is mostly pure types, plus one function (`mergeManifests`) that joins the partial manifests the specs of a run produce.
- `scripts/audit/design-manual/scripts/plan-batches.ts` — Pure planner that splits a design capture into batches small enough for a single reviewer's context. It groups shots by module and case, then packs cases into batches under an image-token ceiling and a tile-count ceiling. File reading and writing is left to the CLI in `plan.ts`.
- `scripts/audit/design-manual/scripts/plan.ts` — A CLI script (`npm run audit:design:plan -- [scope]`) that plans the review batches for the most recent design capture. It reads the capture's manifest, groups the matching shots into batches, writes the planned batches beside the manifest, and prints a summary line per batch.
- `scripts/audit/design-manual/scripts/stitch.ts` — The pure half of the design capture pipeline. A long page cannot be shot in one frame, and a model shrinks images that are too large. This file therefore stitches viewport shots into one tall page image and cuts that image into overlapping tiles. It has no Cypress, browser, or disk dependencies. It works on `pngjs` `PNG` buffers only.
- `scripts/audit/run-check-clean.ts` — Executable entry point (`#!/usr/bin/env tsx`) for the audit tripwire described in `scripts/audit/RULES.md`, rule 6. It is a thin wrapper that forwards command-line arguments to the real logic in `check-clean.ts` and uses the result as the process exit code.
- `scripts/audit/silent-failures/SKILL.md` — name: silent-failures
- `scripts/audit/spec-drift/SKILL.md` — name: spec-drift
- `scripts/audit/spec-gaps/SKILL.md` — name: spec-gaps
- `scripts/audit/suite-bloat/SKILL.md` — name: suite-bloat
- `scripts/audit/test-honesty/SKILL.md` — name: test-honesty
- `scripts/audit/test-honesty/eslint.candidates.config.ts` — A report-only ESLint config for the `test-honesty` audit. It lists every `it`/`test` whose assertions are all weak, meaning they pass for almost any value. It is not part of the lint gate. The gate's own rules refuse a conditional, a missing and a duplicate-titled `expect`. This config is only run by `npm run audit:test-candidates`.
- `scripts/audit/tier-parity/run-tier-parity.ts` — Command-line entry point for the tier-parity check, run with `npm run audit:tier-parity` from the repo root. It prints the differences between neighbouring tiers that `tier-parity.yaml` does not explain. It is a report, not a gate.
- `scripts/audit/tier-parity/tier-parity.ts` — Implements the "tier parity" audit. Outside `src/modules/`, files should be identical on every fork tier, except for differences that `tier-parity.yaml` names with a reason. The audit is report-only: it lists differences and never edits a branch. It is run via `npm run audit:tier-parity` and cited by the ddd-drift audit. The paired frontend carries a byte-identical copy of this file.
- `scripts/audit/tier-parity/tier-parity.yaml` — Configuration read by `tier-parity.ts`. It defines the three project tiers and lists the differences allowed between them. The rule is that files outside `src/modules/` must be identical on every tier, except for what this file lists. The tool compares the empty tier (`main`), core (`core`) and the shop (`demo-shop`, with `poc-shop-frontend` checked out here).
- `scripts/audit/ui-guidelines/SKILL.md` — name: ui-guidelines
- `scripts/audit/ui-guidelines/register.yaml` — A register of every check in the UI-guideline group. It has one row per rule, covering existing and new checks and the rules the app deliberately does not apply. Each row maps a Web Interface Guidelines (`wig:N`) rule to the mechanism that enforces it. The audit's Step 0 reads it. `tests/cross-cutting/ui-guidelines-register.spec.ts` checks every row against the repo, so a renamed rule or a deleted spec fails there.
- `scripts/audit/unused-locale-keys/SKILL.md` — name: unused-locale-keys
- `scripts/audit/unused-locale-keys/report.ts` — A tsx CLI script, run via `npm run audit:locale-keys`, that prints every locale key nothing reads. It is a report, not a gate: it always exits 0 and edits nothing.
- `scripts/audit/unused-locale-keys/scan.ts` — Report-only audit that finds locale keys nothing in the app reads. Dead keys can be leftovers from a refactor, or misplaced keys never wired to a component. Locale JSON has no compiler, so the scan reads the source text. `report.ts` prints the result, and nothing is blocked by it.

---
[[target-repo_INDEX|← target-repo index]]
