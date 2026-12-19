---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: scripts/
<<<<<<< HEAD
files: 71
updated: 2026-12-14T15:16:19.529273+00:00
=======
files: 25
updated: 2026-12-19T06:51:30.752079+00:00
>>>>>>> core
---

# scripts/

## Purpose

<<<<<<< HEAD
`scripts/` holds the repo's build-time and lint-time tooling, mostly run with `tsx`. It generates TypeScript from the API and rules contracts, hosts the project-local ESLint plugin that enforces design-system conventions, and provides checks that keep docs, CSS and the paired backend consistent with the code. It also has helpers for launching a demo backend.

## Key parts

- **`scripts/cli.ts`**: a shared `--flag value` / `--flag=value` reader built on `node:util`'s `parseArgs`. It is lenient (`strict: false`), so unknown flags and positionals are ignored.
- **`scripts/contracts/` generators**: each one writes a TypeScript file from a contract document, and most support `--check` to report drift instead of writing.
  - `generate-asyncapi-types.ts`: realtime types and an inlined JSON-Schema map for SSE frames, from `asyncapi.yaml`.
  - `generate-error-codes.ts`: the `ERROR_CODES` object and `ErrorCode` union, from `x-error-codes` in `openapi.yaml`.
  - `generate-route-table.ts`: the response-schema route table.
  - `generate-operation-modules.ts`: the `OPERATION_MODULES` map, taken from each operation's `x-module` stamp.
  - `generate-upload-types.ts`: the accepted upload media types.
  - `generate-permission-vocabulary.ts`: the permission vocabulary, with its pure half in `permission-vocabulary-render.ts`.
  - `generate-module-registry.ts`: `src/modules.ts`, derived from the module folders.
  - `strip-schema-descriptions.ts`: strips `.describe()` calls from orval's Zod output, as the last step of `gen:api`.
  - `generated-file.ts`: the shared write-or-verify tail every generator uses.
- **`scripts/contracts/shared-rules/`**: the pipeline for the frontend-owned YAML rules.
  - `rules.ts` is the registry (`SHARED_RULES`), with one Zod schema and one row per rules file.
  - `render.ts` turns a parsed rules document into TS source, driven by a `GenerateSpec` from `generate-spec.ts`.
  - `generate-shared-rules.ts` emits JSON Schemas and generated `as const` files.
  - `browser-storage.ts` merges the backend, shell and per-module storage rows.
- **`scripts/eslint/`**: the local ESLint plugin, assembled in `index.ts`.
  - Custom `local/*` rules: `field-autofill`, `img-dimensions`, `mobile-strategy`, `navigation-is-a-link`, `no-hover-only`, `no-number-input`, `submit-button`, `theme-token`, `comment-links` and others.
  - `max-depth-through-closures` and `template-directive-description` are further custom rules.
  - Config builders: `design-config.ts` (Tailwind rules) and `ui-guidelines-config.ts`.
  - Helpers: `template-elements.ts` (Vue template parser types and queries) and `stylesheet-classes.ts` (discovers the app's CSS classes).
- **`scripts/design-policy.ts`**: pure data holding the design lint settings. The ESLint rules and the design specs both read it.
- **`scripts/css-sources.ts`**: collects all shipped CSS (`main.css`, SFC `<style>` blocks, the splash style) as `CssSource` records for the stylesheet specs and the CSS audit.
- **`scripts/docs/`**: checks that facts and paths cited in docs and comments still exist.
  - `check-references.ts` and `code-citations.ts` check cited paths and `docs/` links.
  - `document-facts.ts` checks claims about `package.json` and the API contract.
  - `repo-references.ts` holds the shared path primitives.
- **`scripts/demo/`**: `run-backend.ts` (`npm run backend:demo`) boots the paired backend's demo profile. `scratch-directory.ts` gives spawned backends a disk-backed `TMPDIR` so `mongodb-memory-server` data doesn't fill `/tmp`.

## How it connects

- **Repository root**: the generators read the bundled `openapi.yaml` and `asyncapi.yaml`, and the root `eslint.config.ts` composes the plugin and config blocks from `scripts/eslint/`, which in turn read `scripts/design-policy.ts`.
- **`docs/`**: `scripts/docs/` sweeps the pages for dead paths and facts. `docs/understand/shared-rules.md` and `docs/understand/design-system.md` are cited as the references for the shared-rules and design-policy code.
- **`src/`**:
  - `generate-module-registry.ts` writes `src/modules.ts` from the `src/modules` folders.
  - The route table is consumed by `src/infrastructure/http/response-schema-map.ts` and by each module's `response-schemas.ts`.
  - The CSS and theme tooling reads `src/styles/main.css`, SFC styles under `src/`, and the theme in `src/ui/`.
  - `theme-token` allows colour literals only in `src/ui/vuetify/theme.ts`.
- **Paired backend repo**: several scripts are copies of, or mirror, backend scripts, and some are kept byte-identical or in step by hand. `scripts/demo/run-backend.ts` and the docs checks resolve the sibling checkout.
- **`scripts/audit/` and `scripts/e2e/`**: sibling script modules. The UI-guidelines register used by the lint config lives under `scripts/audit/ui-guidelines/`, and `scripts/demo/` supports the e2e suite's `start-server-and-test` run.

## Where to start

- `scripts/contracts/generated-file.ts` and one small generator such as `generate-error-codes.ts`: together they show the read-contract, render, write-or-`--check` pattern the others follow.
- `scripts/eslint/index.ts` with `scripts/design-policy.ts`: the first lists the local lint rules, and the second holds the settings they share.
=======
`scripts/` holds the frontend repo's standalone tooling: CI checks, docs and reference checkers, the cross-repo pairing checks against the backend, demo-backend helpers, CSS and Tailwind analysis helpers, module registry generation and test-report tooling. Most files are run through `npm run` scripts, and the rest are small libraries shared by those scripts, by ESLint rules and by specs.

## Key parts

- **CI checks (`ci/`)**
  - `check-workflows.mts` parses `.github` workflows and composite actions with GitHub's own parser. It surfaces invalid workflows in the commit check instead of after the push.
  - `known-until.ts` (`check:expiry`) warns 14 days ahead of recorded review-by dates and fails once one has passed.
  - `unpushed.ts` (`check:unpushed`) only warns about commits that have waited more than a day for a push. It is skipped under CI.
- **Pairing with the backend (`pairing/`)**
  - `paired-backend-path.ts` is the single source for locating and driving the sibling backend checkout. It reads the backend path and the reset and demo commands from `.env`.
  - `spec-identity.ts` and `check-spec-identity.ts` (`check:pairing`) verify that a fixed set of shared files is identical in both repos.
  - `audit-twin.ts` does the same for the audit files that either repo may author.
- **Docs checks (`docs/`)**
  - `check-references.ts` (`check:docs-links`) checks that file paths cited in docs exist.
  - `code-citations.ts` finds dead `docs/…` links cited from outside `docs/`.
  - `document-facts.ts` holds pure checks of facts about `package.json` and the API contract.
  - `repo-references.ts` holds the path-existence primitives. It is shared with the `local/comment-links` lint rule.
- **Modules**
  - `module-manifest.ts` reads each module's tier and `dependsOn` from `src/modules/<name>/module.yaml`.
  - `module-registry.ts` generates `src/modules.ts` from the folders under `src/modules/`.
  - `spec-headers.ts` defines and checks the `// requires-module:` header on cross-module specs.
- **Styling and design**
  - `design-policy.ts` is pure data holding the design-lint knobs. ESLint, the CSS audit and the design specs all read it.
  - `css-sources.ts` collects all shipped CSS and records start lines.
  - `tailwind-build.ts` compiles Tailwind classes from `src/styles/main.css` without Vite.
- **Demo backend (`demo/`)**
  - `run-backend.ts` (`backend:demo`) boots the paired backend's demo profile.
  - `scratch-directory.ts` gives demo backends a disk-backed `TMPDIR` and reclaims directories leaked by dead runs.
- **Testing helpers (`testing/`)**
  - `report-results.ts` (`test:report`) summarizes Jest or Vitest JSON reports per module.
  - `pull-artifact.ts` and `github-artifacts.ts` download the newest unexpired artifact from a run on `main`. `github-artifacts.ts` is the pure selection logic.
- **Shared utilities**
  - `cli.ts` is lenient `parseArgs` wrapping.
  - `git-base.ts` gives nested `git` calls a sanitized environment.
  - `fail-script.ts` is a dependency-free top-level failure handler.

## How it connects

- **Repository root:** the scripts are wired up as `npm run` entries (`check:workflows`, `check:expiry`, `check:unpushed`, `check:pairing`, `check:docs-links`, `backend:demo`, `test:report`). `check:pairing` also runs in `ci.yml` and in `npm run complete`. `check-workflows.mts` reads the root `.github` folder, and the docs checkers read the root docs and `package.json`.
- **`src/` and `src/modules/locales/`:** `module-registry.ts` writes `src/modules.ts`. `module-manifest.ts` reads `src/modules/*/module.yaml`. `css-sources.ts` reads `src/styles/main.css` and the SFC style blocks. `design-policy.ts` imports the theme colour maps from `src/ui/vuetify/theme`.
- **Sibling `scripts/` subfolders (`audit/`, `contracts/`, `e2e/`, `eslint/`, `lighthouse/`, `mutation/`):** these are separate script groups that sit alongside these files and reuse them.
  - `eslint/` uses `design-policy.ts` and `repo-references.ts`.
  - The CSS audit uses `design-policy.ts` and `css-sources.ts`.
  - `audit-twin.ts` guards `scripts/audit/` files.
  - `pull-artifact.ts` serves the mutation report and the Lighthouse baseline.
- **Paired backend:** several files mirror or are checked against counterparts in the sibling backend, including `check-references.ts`, `code-citations.ts` and `known-until.ts`. Some are kept byte-identical, and none is generated from another.

## Where to start

- `scripts/pairing/paired-backend-path.ts` shows how the repo finds and drives its backend. The demo and pairing scripts all build on it.
- `scripts/ci/known-until.ts` is a small, self-contained example of the check-script pattern: it has a clear header, warns ahead of a date and fails after it. Read it next.
>>>>>>> core

## Connected modules
```mermaid
flowchart LR
    m_scripts["scripts/"]
<<<<<<< HEAD
    m_docs["docs/<br/>25 files"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_scripts_e2e["scripts/e2e/<br/>34 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules["src/modules/<br/>108 files"]
    m_src_modules_locales["src/modules/locales/<br/>44 files"]
    m_src_modules_orders["src/modules/orders/<br/>65 files"]
    m_src_modules_stats["src/modules/stats/<br/>37 files"]
    m_src_modules_users["src/modules/users/<br/>34 files"]
    m_src_ui["src/ui/<br/>58 files"]
    m_scripts --- m_docs
=======
    m_scripts_audit["scripts/audit/<br/>39 files"]
    m_scripts_contracts["scripts/contracts/<br/>15 files"]
    m_scripts_e2e["scripts/e2e/<br/>34 files"]
    m_scripts_eslint["scripts/eslint/<br/>16 files"]
    m_scripts_lighthouse["scripts/lighthouse/<br/>13 files"]
    m_scripts_mutation["scripts/mutation/<br/>10 files"]
    m_src["src/<br/>28 files"]
    m_src_modules_locales["src/modules/locales/<br/>44 files"]
>>>>>>> core
    m_scripts --- m_scripts_audit
    m_scripts --- m_scripts_e2e
<<<<<<< HEAD
    m_scripts --- m_src_infrastructure
    m_scripts --- m_src_modules
    m_scripts --- m_src_modules_locales
    m_scripts --- m_src_modules_orders
    m_scripts --- m_src_modules_stats
    m_scripts --- m_src_modules_users
    m_scripts --- m_src_ui
    style m_scripts stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs|docs/]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_scripts_e2e|scripts/e2e/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules|src/modules/]] · [[target-repo_src_modules_locales|src/modules/locales/]] · [[target-repo_src_modules_orders|src/modules/orders/]] · [[target-repo_src_modules_stats|src/modules/stats/]] · [[target-repo_src_modules_users|src/modules/users/]] · [[target-repo_src_ui|src/ui/]]

## Files
- `scripts/cli.ts` — Small shared helper for reading a script's command line (`--flag value` and `--flag=value`) using `node:util`'s `parseArgs`, instead of each script hand-rolling `indexOf`/`startsWith` parsing. It is deliberately lenient (`strict: false`): unknown flags and positionals are ignored, which matches how `npm run x -- --flag` passes through flags npm itself adds.
- `scripts/contracts/generate-asyncapi-types.ts` — A `tsx` script that reads the bundled root contract `asyncapi.yaml` and generates TypeScript realtime contract types into the file given by the required `--out` argument. It is a copy of a generator shared with a sibling backend repo. This copy also emits an inlined-JSON-Schema map for runtime validation of SSE frames, while the backend copy emits queue-payload Zod validators instead. The header says shared logic (input format, channel/message naming) must be kept in step across both copies by hand.
- `scripts/contracts/generate-error-codes.ts` — A standalone `tsx` script that reads the `x-error-codes` extension from the bundled `openapi.yaml` and generates a TypeScript file at the path given by `--out`. The output contains an `ERROR_CODES` constants object and a derived `ErrorCode` union type. Call sites can then write `ERROR_CODES.CART_EMPTY` instead of retyping strings. The script is shared byte-identical between a pair of repos, and both read the same `openapi.yaml`.
- `scripts/contracts/generate-module-registry.ts` — A small `tsx` CLI script, run via `npm run gen:module-registry`, that generates the module registry file (`src/modules.ts`) from the contents of the module folders. With `--check`, it reports drift instead of writing the file. It keeps the generated module registry in sync with `src/modules`.
- `scripts/contracts/generate-operation-modules.ts` — A `tsx` script that reads the bundled `openapi.yaml` and emits a generated TypeScript file exporting `OPERATION_MODULES`, a map from each generated `@api` function name to the backend module that owns it. The module is taken from each operation's `x-module` stamp. The contract doesn't otherwise say which module owns an operation, so this map gives lint or test checks (the module-coupling cross-cutting spec) something to compare an import against `dependsOn`.
- `scripts/contracts/generate-permission-vocabulary.ts` — A small CLI script (run with `tsx`) that generates the permission vocabulary module from `authorization-keys.generated.yaml`. The output contains actions, subjects, rule ids, set names, scopes, step-up tiers and the subject-to-actions pair map. Each is emitted as a runtime array plus its union type. It exists so the backend and frontend share one generated vocabulary derived from the same YAML document.
- `scripts/contracts/generate-route-table.ts` — A build-time script (run with `tsx`) that reads `openapi.yaml` and writes a TypeScript file containing a response-schema route table: one row per operation with an `operationId`. According to its header comments, the table is consumed by `src/infrastructure/http/response-schema-map.ts` and by each module's own `response-schemas.ts`. It deliberately does not import `@api/schemas`. Schema names stay plain strings, so the table can be used before the large zod chunk has loaded.
- `scripts/contracts/generate-shared-rules.ts` — A `tsx` script that regenerates everything derived from the frontend-owned shared rules YAML files. For each rule in the `SHARED_RULES` registry it emits a committed JSON Schema (from the rule's Zod schema, so other frontends can validate the same YAML without Zod) and a gitignored generated TypeScript file (an `as const` data file) that the code imports. With `--check`, it writes nothing and fails on stale files. The script itself has no argument parsing, so the check/write switch is handled in `writeOrCheck`.
- `scripts/contracts/generate-upload-types.ts` — A standalone `tsx` script that reads the bundled `openapi.yaml` and generates a TypeScript file listing the accepted upload media types. Each multipart `imageUpload` part declares `encoding.imageUpload.contentType` (stamped by the bundler from the root's `x-image-upload-types`). The backend's `fileFilter` and the frontend's file picker both consume the output, so the contract is the single place the list is written.
- `scripts/contracts/generated-file.ts` — Provides the shared "write-or-verify" tail that every contract generator ends with. A generator hands it the expected file text. The helper then either writes that text to disk or, under `--check`, verifies the file on disk matches. The file is marked as a shared script that is byte-identical in both repos of the pair.
- `scripts/contracts/permission-vocabulary-render.ts` — The pure half of the permission-vocabulary generator. It parses the shared authorization YAML document (`contracts/authorization-keys.generated.yaml`), validates it, extracts the closed lists of actions, subjects, rule ids, sets, scopes and step-up tiers, and renders them as TypeScript source. It does no filesystem access, so tests can exercise it directly. It is a shared script, kept identical by hand in both repos of the pair, and is deliberately not in `SHARED_FILES`.
- `scripts/contracts/shared-rules/browser-storage.ts` — Builds the merged browser-storage inventory (the data behind the privacy page's table) from three sources: the backend's cookies, the shell's own rows, and each module's own rows. It is pure (no filesystem access), so tests can exercise every error path directly.
- `scripts/contracts/shared-rules/generate-spec.ts` — Type-only module defining the "spec" a rules file declares to describe how it becomes a committed `as const` TypeScript file. It is read by `generate-shared-rules.ts` at generation time, never at runtime. The shapes mirror the backend's generator, so a rules file written for one side reads the same on the other. See `docs/understand/shared-rules.md`.
- `scripts/contracts/shared-rules/render.ts` — The pure half of the shared-rules code generator. It takes a parsed, schema-checked rules document plus a `GenerateSpec` and returns the text of a generated TypeScript module. It does no filesystem access, so tests can call it directly. The output is "before Prettier", so formatting is handled elsewhere.
- `scripts/contracts/shared-rules/rules.ts` — Central registry of the frontend-owned rules files under `shared/rules/`. It defines the Zod schema for each YAML file and one row per file in `SHARED_RULES`, describing where the YAML lives, how it is validated, how its generated-constants document is derived, and what file gets generated. Adding a rule means adding one schema and one row. The schemas are also exported as JSON Schema so another frontend can validate the same files without Zod.
- `scripts/contracts/strip-schema-descriptions.ts` — A standalone `tsx` script that removes every `.describe(...)` call from the Zod schemas generated by orval, rewriting the target file in place. orval can't suppress OpenAPI descriptions, so about 1,700 `.describe()` string literals would otherwise ship in the runtime bundle even though the schemas are only `.safeParse()`d and never read for `.description`. It runs as the last step of `gen:api`, right after orval.
- `scripts/css-sources.ts` — Collects every piece of CSS the app ships with into a uniform list of `CssSource` records, for the stylesheet specs and the CSS audit. The sources are `src/styles/main.css`, each SFC `<style>` block under `src/` (test folders excluded), and the splash `<style>` in `index.html`. Each source records the file line its CSS starts on, so a PostCSS node line maps back to a line of the real file.
- `scripts/demo/run-backend.ts` — A thin CLI wrapper (`npm run backend:demo`) that boots the paired backend's demo profile from this repo. It exists so `start-server-and-test` (or a human) has a single command with the backend path already resolved, using the same sibling-checkout resolution as `check-spec-identity`, so both always agree on which API the suite targets.
- `scripts/demo/scratch-directory.ts` — Provides a disk-backed per-run scratch directory to use as `TMPDIR` for demo backends this repo spawns. `mongodb-memory-server` writes data under `os.tmpdir()` (often a small RAM-backed tmpfs) and only cleans up on a graceful `stop()`, so killed backends leak ~200 MB each and eventually fill `/tmp`. This file moves that data to the user's cache directory and sweeps leftovers from dead runs.
- `scripts/design-policy.ts` — The single place for the design lint rules' tunable settings. It is pure data: it imports only the theme's colour maps, so specs can load it without a browser. `eslint.config.ts` reads it (through `scripts/eslint/design-config.ts`), as do the `local/*` design rules and the design specs under `tests/`. The file's header points to `docs/understand/design-system.md` for what each knob means.
- `scripts/docs/check-references.ts` — A `tsx` CLI, run as one step of `npm run check`, that verifies every file path the docs *claim* exists actually does. `docs:build` already fails on dead links between pages, but nothing catches a dead *fact* (e.g. a page citing a path that has since been removed). This script sweeps the docs' inline code spans, resolves each claimed path against the repo tree (and the paired backend's tree), and reports unresolved ones. It mirrors the same-named script in the paired backend, but the two are independent and not generated from each other.
- `scripts/docs/code-citations.ts` — Finds dead `docs/…` links cited *outside* `docs/` (in `src/`, `scripts/`, YAML files and `.env-example`). A citation is dead if the cited page isn't a tracked file or if its `#anchor` doesn't match a heading of that page. It resolves citations the way `check-references.ts` resolves a page's own citations. It does not judge wording, coverage or the number of citations. The file mirrors a same-named script in the paired backend repo, and neither is generated from the other.
- `scripts/docs/document-facts.ts` — Pure, text-in/findings-out checks for facts that docs pages state about `package.json` and the generated API contract. It is kept separate from the file-path sweep because these rules need no git tree, only a page's text and a list of names, so each rule is a plain function that a spec can drive with a fixture.
- `scripts/docs/repo-references.ts` — Shared primitives for deciding whether a path cited in prose or in a comment still exists in this repo. It is used by `check-references.ts` (every `docs/*.md` page) and by the `local/comment-links` ESLint rule (every `.ts` comment), so both agree on what counts as a real path. Caller-specific policies, such as VitePress `./relative` resolution or paired-repo tokens, stay with each caller.
- `scripts/eslint/comment-links.ts` — Defines an ESLint rule, `commentLinks`, that flags comments citing a `.ts`/`.tsx` file that no longer exists. It is the comment-side counterpart of `scripts/docs/check-references.ts`, which does the same check for `docs/*.md` pages, and it reuses that machinery so a renamed or removed file doesn't leave a comment pointing at nothing.
- `scripts/eslint/design-config.ts` — Builds the Tailwind half of the design lint as ESLint flat-config blocks for `eslint.config.ts`, using `eslint-plugin-better-tailwindcss`. It reads the Tailwind `@theme` in `src/styles/main.css` live, so a newly added token is immediately a valid class and the canonicaliser can rewrite an equal arbitrary value into it. Severities and the root font size come from `scripts/design-policy.ts`. Stylistic rules (class order, line wrapping, variable syntax) are deliberately left off.
- `scripts/eslint/field-autofill.ts` — Defines the custom ESLint rule `local/field-autofill`. It flags text fields that don't declare what they are (`autocomplete`, `name`, the matching `type`/`inputmode`/`spellcheck`), so browsers and password managers can fill them and mobile keyboards fit. It is based on Vercel Web Interface Guidelines items WIG:39, 40, 43 and 48. It offers suggestions only, never autofixes. The reason given is that `eslint --fix` in lint-staged would otherwise rewrite frozen hits in every file someone touches.
- `scripts/eslint/img-dimensions.ts` — Defines the ESLint rule `local/img-dimensions`, which refuses images that do not reserve their box before loading, so the page does not jump (layout shift). It is based on WIG:80 from the Vercel Web Interface Guidelines.
- `scripts/eslint/index.ts` — Entry point for the project-local ESLint plugin that enforces this repo's design-system conventions. It gathers the individual rule implementations into a single rule table. The rules live in the repo rather than in a published plugin because they encode conventions specific to this repo and have only one consumer.
- `scripts/eslint/max-depth-through-closures.ts` — A custom ESLint rule (`maxDepthThroughClosures`) that limits block nesting while continuing to count through callbacks. ESLint's built-in `max-depth` resets to zero inside every function, so a `.then` callback or an arrow passed to `.map` hides the nesting depth a reader still carries. This rule keeps counting through those closures.
- `scripts/eslint/mobile-strategy.ts` — Defines the custom ESLint rule `local/mobile-strategy`, which checks Vue templates so that components needing a phone strategy actually carry one. It reports at the element's line, so a new dialog or table fails lint where it is written. Tag names and the single allowed file come from the shared design policy rather than being hard-coded.
- `scripts/eslint/navigation-is-a-link.ts` — Defines the custom ESLint rule `local/navigation-is-a-link` for Vue templates. It flags an `@click` handler whose only job is `router.push(…)` or `router.replace(…)`, because navigation should be a link (`:to`) so that new-tab, Cmd/middle-click and address display work. The rule is based on Vercel Web Interface Guidelines items WIG:19 and WIG:98.
- `scripts/eslint/no-hover-only.ts` — Defines the custom ESLint rule `local/no-hover-only`, which flags Vue template interactions that only work by hover or gesture. Touch devices have no hover and keyboards have no gestures, so the rule asks for a click handler or a visible control instead. Hover cues in Tailwind classes (`hover:underline`) are left to `no-restricted-classes`.
- `scripts/eslint/no-number-input.ts` — Defines the custom ESLint rule `local/no-number-input`, which refuses `type="number"` on inputs. Per the GOV.UK Design System guidance (also WIG:40), `type="number"` scrolls its value on a mouse wheel, accepts `e`, and is announced poorly. A text field with `inputmode="numeric"` avoids these problems. The rule offers suggestions only and never an autofix.
- `scripts/eslint/stylesheet-classes.ts` — Discovers the app's own CSS classes by reading the stylesheets under `src/`, so the `no-unknown-classes` ESLint rule doesn't need a hand-maintained class list. It separates classes into global ones (valid in any file) and scoped ones (valid only in the SFC that defines them), since a scoped class used elsewhere styles nothing.
- `scripts/eslint/submit-button.ts` — Defines the custom ESLint rule `local/submit-button`, which refuses a button that is greyed out because the form is invalid. The reasoning (citing WIG:45/46, GOV.UK, Shopify Polaris) is that a disabled Save gives no reason, while a pressable Save can show every error on first press and focus the first one.
- `scripts/eslint/template-directive-description.ts` — Defines a custom ESLint rule, `template-directive-description`, that requires every `<!-- eslint-disable… -->` comment in a Vue template to carry a reason. `@eslint-community/eslint-comments/require-description` only reads script comments, so a reason-less template disable would otherwise pass every other rule.
- `scripts/eslint/template-elements.ts` — Shared helper module for the UI-guideline ESLint rules that inspect Vue templates. It defines TypeScript types for the parts of `vue-eslint-parser` elements and attributes that the rules read, plus small query helpers and a visitor wrapper. Each rule keeps its own checks; this file only names the parser's shapes.
- `scripts/eslint/theme-token.ts` — Defines the `local/theme-token` ESLint rule: every colour in source must be a named theme colour, or it is a finding. It works on the AST, so it reports at the exact line, shows up in the editor, and never mistakes a comment for a string. The allowed names come from `scripts/design-policy.ts`, which derives them from the theme the app runs on. The only permitted home for colour literals is `src/ui/vuetify/theme.ts`.
- `scripts/eslint/ui-guidelines-config.ts` — Holds the UI-guideline lint rules that are plain configuration rather than custom `local/*` rules: shared rule selectors, the Vue style guide, and a ban on hand-rolled locale formatting. It exports ESLint flat-config blocks that `eslint.config.ts` composes in. Shared rule ids (`no-restricted-syntax`, `no-restricted-properties`) are never frozen in the suppressions file. A hit needs a reasoned `eslint-disable-next-line`. The register of all checks lives in `scripts/audit/ui-guidelines/register.yaml`.
- `scripts/fail-script.ts` — A last-resort handler for a script's top-level promise: it logs what failed and sets a failing exit code. It lives in its own import-free file so a docs generator can use it without loading the logger, config, or Mongoose, as the paired backend's `scripts/run-script.ts` does.
- `scripts/git-base.ts` — Shared helper for scripts that spawn a nested `git`. It provides a sanitized copy of the environment so the child `git` isn't affected by `GIT_*` variables inherited from an outer process, typically a git hook.
- `scripts/lighthouse/analytics-sink.ts` — A local HTTP server that stands in for Faro's collector and Umami's script host during a Lighthouse audit. With the audit build's `VITE_FARO_URL` and `VITE_UMAMI_SRC` pointed at it, the consent banner shows and Faro boots as on a first visit, while no data leaves the machine. Reasoning is documented in `docs/understand/tours.md`.
- `scripts/lighthouse/audit-environment.ts` — Defines what the Lighthouse audit build is given: the environment variables (all URLs pointing at loopback) and the list of container-start generator scripts to run. It is split out of `build.ts` so the unit suite can import it without pulling in the build itself.
- `scripts/lighthouse/baseline.ts` — Defines the Lighthouse timing baseline format and the "ratchet" that updates it. A metric is only recorded when it improves, a new case is recorded at its first measurement, and raising a number is left to a person's commit. Nothing here gates (the doc comment cites D3): timing is a report, not a verdict. It follows the same rule as `scripts/mutation/baseline.ts`.
- `scripts/lighthouse/build.ts` — A `tsx` script that produces everything the Lighthouse audit serves: a production Vite build in `AUDIT_BUILD_DIR` (`dist-lighthouse`), plus the files a container normally writes at start. It runs the real production generator scripts so Lighthouse audits exactly what production serves, with no second copy of the key whitelist. It uses a dedicated build rather than `build:e2e`, because `build:e2e` turns response validation on, which would be measured as app cost.
- `scripts/lighthouse/chrome.ts` — Launches the Chrome instance used for Lighthouse audits with an "egress lock" on, so nothing leaves the machine during an audit. It combines `chrome-launcher`'s default flags with extra flags that refuse all non-loopback hostnames and addresses, then attaches Puppeteer to the running Chrome.
- `scripts/lighthouse/collect.ts` — The I/O half of the Lighthouse runner. For each audit case it opens an isolated browser context, optionally signs in as a seeded persona through the real login form, runs the case's `prepare` step, then runs Lighthouse several times against the resolved route and returns the reports. Isolating each case in its own context keeps cookies from leaking between cases.
- `scripts/lighthouse/evaluate.ts` — Pure (no I/O) evaluation step of the Lighthouse tooling. It takes the Lighthouse reports from every run of every case and turns them into hard failures, report-only warnings, and per-metric medians. It encodes decision D3 (documented in `docs/understand/tours.md`): structure and audit failures gate the run, while timing and CLS are warnings.
- `scripts/lighthouse/pull-baseline.ts` — A CLI script (run via `npm run test:lighthouse:pull`) that downloads the baseline proposed by the nightly Lighthouse run and writes it over the existing Lighthouse baseline file. The nightly job has no write access, so it uploads the proposed baseline as a GitHub Actions artifact. This script lets a developer fetch it, review the diff, and commit it normally. It requires the GitHub CLI to be installed and logged in (`gh auth login`).
- `scripts/lighthouse/route.ts` — Resolves a Lighthouse case's route by replacing `{subject:<name>}` placeholders with real row ids that the backend publishes via `/__test/scenario`. For example, `{subject:product.rich}` becomes that row's id. The module is pure: it does no I/O and only transforms strings.
- `scripts/lighthouse/run.ts` — Entry-point script (`tsx`) that runs the Lighthouse audit over every registered case, compares the results against a stored baseline, and writes reports plus a summary. It is run via `npm run test:lighthouse`, which builds the app and starts both servers (via `start-server-and-test`) before invoking it. Configuration comes from env variables rather than flags.
- `scripts/lighthouse/settings.ts` — Pure-data module that defines what Lighthouse is told to do: the mobile phone profile, which categories are audited, which audits are skipped, and flags that keep the run quiet. It is kept free of side effects so a unit test can pin the profile to Lighthouse's own preset. The module header says the reasoning behind the choices is documented in a separate docs page, which this page does not link to.
- `scripts/lighthouse/summary.ts` — Builds the human-readable Markdown summary of a Lighthouse evaluation: one table per run, with timing medians shown against their budgets. The output is meant for the terminal, the report folder and the nightly's step summary. The module is pure (string in, string out, no I/O).
- `scripts/lighthouse/update-baseline.ts` — A small CLI script (run via `npm run test:lighthouse:baseline`) that ratchets the Lighthouse baseline file using the proposed baseline written by the last Lighthouse run. It writes the updated baseline to disk so the diff can be reviewed and committed as usual. The file's header comment points to a "baseline-and-ratchet" section of the Lighthouse build docs for more detail.
- `scripts/module-manifest.ts` — Builds a manifest of every frontend module under `src/modules/`, reading each module's metadata file (a per-module YAML file named `module.yaml`, which sits beside the module rather than being a repo-level file) for its tier (a single `tier:<name>` tag in `tags`) and its `dependsOn` list of backend module names. Metadata lives beside each module, so deleting a module folder deletes its entry. Problems are collected rather than thrown.
- `scripts/module-registry.ts` — Generates the text of `src/modules.ts`, the registry of enabled domain modules, from the folders under `src/modules/`. Adding a module means adding a folder and removing one means deleting it, so no hand-maintained list exists.
- `scripts/mutation/baseline.ts` — Implements the per-file mutation-score ratchet. Stryker's thresholds (`high`/`low`/`break`) are global, so a strong file can hide a weak one in the pooled average. This module records each file's score in a committed baseline JSON file and compares later runs against it, so a drop fails the check, an improvement is locked in, and a new file gets an explicit entry (even `0`). It only reads and writes data and builds messages. It has no CLI of its own.
- `scripts/mutation/check-baseline.ts` — CLI entry point for the per-file mutation-score ratchet. It reads the last Stryker JSON report and either checks it against the committed baseline or, with `--update`, records improvements and new files. It does not run Stryker itself, so the check is cheap and a CI job can run the mutation step and the gate step separately.
- `scripts/mutation/overlay.ts` — Lays a partial Stryker run (`npm run test:mutation -- --mutate <file>`) over the full mutation report already on disk, so `reports/mutation/` keeps one report covering every file. Because Stryker numbers tests and mutants per report, ids from the two reports would collide, so this file renumbers them. It also renders the merged report into Stryker's own HTML page. The paired backend has the same overlay beside its sweep merge.
- `scripts/mutation/pull-report.ts` — CLI script behind `npm run test:mutation:pull`. It downloads the newest nightly mutation-testing report from GitHub, writes it where a local run would write it, and then records the mutation baseline from that report. The baseline is derived from the report, as in CI, so the two cannot disagree. Requires the GitHub CLI to be logged in (`gh auth login`).
- `scripts/mutation/run-tests.ts` — Wrapper around Stryker, run via `npm run test:mutation`. It does four things a JSON config can't: reads machine-specific settings from `.env`, clears leftover sandboxes before a run, aborts runs stuck in an out-of-memory restart loop, and keeps the mutation report whole after a partial (`--mutate`) run. The backend has a similar but not identical wrapper at the same path.
- `scripts/pairing/audit-twin.ts` — Checks that the audit files `scripts/audit/RULES.md` and `scripts/audit/check-clean.ts` are the same in this repo and its sibling repo (the frontend), so an audit rule changed on one side can't silently fork. It is kept separate from the `SHARED_FILES` list, which holds files this repo produces and copies across. These two files are authored on either side. The frontend carries a byte-identical copy of this file.
- `scripts/pairing/check-spec-identity.ts` — CLI entry point for the cross-repo contract check (`npm run check`). It verifies that a set of shared files, plus the "audit twin" files (`RULES.md`, `check-clean.ts`), are identical between this repo and its paired sibling backend checkout. It runs in CI (`ci.yml` checks out the sibling and passes `BACKEND_PATH`), as part of `npm run complete`, and standalone.
- `scripts/pairing/paired-backend-path.ts` — Single source of truth for how this frontend repo locates and drives its paired backend checkout. It resolves the backend path and reads the environment-driven commands (live reset, demo boot) and the demo shard limit, so every consumer agrees on which backend it means and none has to load `.env` itself.
- `scripts/pairing/spec-identity.ts` — Implements the cross-repo contract check between this frontend repo and its paired backend. A fixed list of files exists identically in both checkouts, and codegen on both sides reads them. A silent fork of one would not fail either CI. This module defines that list and compares each file against a sibling checkout. It is a twin of the backend's own copy of the list and comparison, except for `fingerprint`, which this repo needs because it can pair with either the Node or the PHP backend.
- `scripts/spec-headers.ts` — Defines the `// requires-module: a, b` header that cross-module e2e specs carry, and the check that keeps those headers accurate. The header records which modules' data a spec borrows, which imports cannot show. It lets someone removing a module start from `git grep "requires-module:.*\bnotes\b"`. See `docs/understand/modules-adding-and-deleting.md`.
- `scripts/tailwind-build.ts` — Builds Tailwind classes from `src/styles/main.css` the way Vite would, but without Vite. It compiles the entry stylesheet once using Tailwind v4's public `compile()` API, then turns any list of candidate class names into the CSS Tailwind generates for them. A candidate Tailwind doesn't recognize produces no output.
- `scripts/testing/github-artifacts.ts` — Decides which uploaded GitHub Actions artifact a `pull-*` script should download: the newest, unexpired artifact of a given name from a run on `main`. It is shared by the mutation report and the Lighthouse baseline. The file is pure logic with no GitHub calls or file writes.
- `scripts/testing/pull-artifact.ts` — Downloads the newest artifact a nightly workflow uploaded and copies selected files out of it into the working tree. It is the GitHub half of the `pull-*` scripts. Nightlies have no write access, so they upload their measurements as artifacts instead of committing them. Requires the GitHub CLI, logged in with `gh auth login`.
- `scripts/testing/report-results.ts` — A `tsx` CLI (`npm run test:report`) that reads a test runner's JSON report and prints a per-module summary of tests, failures and time, plus the slowest suites and tests and a list of failures named by module. It exists because logs and the layer-shaped test scripts can't show which module owns a failure or what a module's tests cost. It is a fork of the backend's script and is not kept in step with it. It is not listed in `SHARED_FILES` (`scripts/pairing/spec-identity.ts`).
=======
    m_scripts --- m_scripts_eslint
    m_scripts --- m_scripts_lighthouse
    m_scripts --- m_scripts_mutation
    m_scripts --- m_src
    m_scripts --- m_src_modules_locales
    style m_scripts stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_scripts_contracts|scripts/contracts/]] · [[target-repo_scripts_e2e|scripts/e2e/]] · [[target-repo_scripts_eslint|scripts/eslint/]] · [[target-repo_scripts_lighthouse|scripts/lighthouse/]] · [[target-repo_scripts_mutation|scripts/mutation/]] · [[target-repo_src|src/]] · [[target-repo_src_modules_locales|src/modules/locales/]]

## Files
- `scripts/ci/check-workflows.mts` — A CI check, run via `npm run check:workflows`, that parses every GitHub workflow and composite action in the repo's `.github` folder with GitHub's own parser (`@actions/workflow-parser`). It catches YAML that is valid but not a valid workflow, such as an expression naming a context that isn't available or a misspelt key. GitHub would otherwise only reject these after the push. The check surfaces them in the commit check instead.
- `scripts/ci/known-until.ts` — A CI script (`npm run check:expiry`) that reads dates the repo has written down for revisiting, such as ignored security findings or exceptions with a "review by" day. It warns 14 days ahead and fails once a date has passed. Renewing a date therefore has to be a deliberate commit. The header says the frontend carries a byte-identical copy of this file.
- `scripts/ci/unpushed.ts` — A warn-only check (`npm run check:unpushed`) that flags commits that have waited more than a day for a push to `origin`. The age is measured from the oldest commit that no `origin` branch has. It never fails the run. It is skipped under CI and when there is no `origin` remote. A comment in the file says the frontend carries a byte-identical copy.
- `scripts/cli.ts` — Shared command-line argument helpers for scripts. It wraps `node:util`'s `parseArgs` so scripts read `--flag value` and `--flag=value` consistently, instead of each hand-rolling `indexOf`/`startsWith` parsing. Parsing is deliberately lenient (`strict: false`), so unknown flags and positionals are ignored. This matches how `npm run x -- --flag` already passes along flags that npm itself adds.
- `scripts/css-sources.ts` — Collects all CSS the app ships with so the stylesheet specs and the CSS audit can analyze it. CSS lives in three places: `src/styles/main.css`, every SFC `<style>` block under `src/` (test folders excluded), and the inline splash `<style>` in `index.html`. Each source records the file line its CSS starts on, so a PostCSS node line maps back to a line in the real file.
- `scripts/demo/run-backend.ts` — A thin exec wrapper that boots the paired backend's demo profile from this repo (`npm run backend:demo`), so `start-server-and-test` or a human has a single command with the backend path already resolved. It uses the same sibling-checkout resolution as `check-spec-identity`, so both always agree on which backend the suite talks to.
- `scripts/demo/scratch-directory.ts` — Provides a disk-backed, per-run scratch directory to use as `TMPDIR` for demo backends this repo spawns. `mongodb-memory-server` writes data under `os.tmpdir()` (often a small RAM-backed tmpfs) and only cleans up on a graceful `stop()`, so killed backends leak ~200 MB each and eventually fill `/tmp`. This module moves that data to the user's cache directory and reclaims leaked directories from dead runs.
- `scripts/design-policy.ts` — The single file holding the knobs for the project's design lint rules. It is pure data (it imports only the theme's colour maps from `src/ui/vuetify/theme`), so ESLint config, the `local/*` design rules, the CSS audit and the design specs can all load it without a browser. The meaning of each knob and how to change one is documented in `docs/understand/design-system.md`.
- `scripts/docs/check-references.ts` — A CLI step of `npm run check:docs-links` that checks every file path the docs *claim* exists against the files that actually exist. `docs:build` only rejects dead links between pages. This script catches dead facts, such as a page that cites a removed path as current. It mirrors the paired backend's `scripts/docs/check-references.ts`, but each repo reads its own tree and aliases, and neither file is generated from the other. It also enforces floors so a sweep that silently reads nothing can't report a clean tree.
- `scripts/docs/code-citations.ts` — Finds dead `docs/…` links cited outside `docs/`: in source comments, scripts, contract YAML and `.env-example`. It resolves citations the way `check-references.ts` resolves a page's own citations. It checks that the cited page is tracked and that any `#anchor` is a heading of that page. It does not judge wording, coverage or how many citations exist. It mirrors the same-named file in the paired backend, and neither is generated from the other.
- `scripts/docs/document-facts.ts` — Pure, text-in/findings-out checks for facts a docs page states about `package.json` and the generated API contract. It needs no git tree, only a page's markdown and lists of known names, so each rule is a plain function that a spec can drive with fixtures. The caller supplies pages and name sets and reports the findings.
- `scripts/docs/repo-references.ts` — Shared machinery for deciding whether a path cited in prose or in a comment still exists in this repo. It is used by `check-references.ts` (every `docs/*.md` page) and the `local/comment-links` lint rule (every `.ts` comment), so both agree on what counts as a real path. Policies that differ by caller stay in the callers, such as VitePress `./relative` resolution and paired-repo tokens for pages. This file holds only the primitives.
- `scripts/fail-script.ts` — A last-resort handler for a script's top-level promise. It reports what failed and sets a non-zero exit code. It has no imports, so a docs generator can use it without loading the logger, config or Mongoose, which `<paired-backend>/scripts/run-script.ts` does load.
- `scripts/git-base.ts` — Shared helper for every script that spawns a nested `git`. It builds a sanitized copy of the process environment, so a nested `git` isn't redirected or reconfigured by `GIT_*` variables inherited from an outer process such as a git hook.
- `scripts/module-manifest.ts` — Loads each frontend module's tier and allowed sibling dependencies from a per-module metadata file, `src/modules/<name>/module.yaml`. The metadata lives with the module folder, so deleting a module deletes its entry and nothing goes stale. It reads the same two fields (the `tier:` tag in `tags`, and `dependsOn`) that the paired backend keeps in its own metadata file.
- `scripts/module-registry.ts` — Generates the text of `src/modules.ts`, the registry of enabled domain modules, from the folders under `src/modules/`. Adding a module means adding a folder, and removing one means deleting it, so no hand-maintained list names any module.
- `scripts/pairing/audit-twin.ts` — Checks that the audit files both repos keep identical (`scripts/audit/RULES.md`, `scripts/audit/check-clean.ts` and the workflow parse step) have not silently diverged from the sibling checkout. It is kept separate from the `SHARED_FILES` list. That list covers files this repo produces and copies across, while these files are authored on either side. The frontend holds a byte-identical copy of this file.
- `scripts/pairing/check-spec-identity.ts` — CLI entry point for the cross-repo contract check (`npm run check:pairing`). It confirms that a set of shared files in this repo is identical to the copies in the paired sibling backend repo, and it fails if they have drifted. It runs in `ci.yml` (which checks out the sibling and passes `BACKEND_PATH`) and in `npm run complete`, and it can also be run alone.
- `scripts/pairing/paired-backend-path.ts` — Single source of truth for how this frontend repo locates and drives its paired backend checkout. It resolves the backend path and reads the env-configured commands for resetting the live backend and booting the demo backend, so every caller agrees on which backend is meant. `npm run` does not load `.env`, so this file reads it itself.
- `scripts/pairing/spec-identity.ts` — Implements the cross-repo contract check. A fixed set of files exists identically in both this frontend repo and the paired backend, and codegen on both sides reads the specs among them. This file lists those files and compares them against a sibling checkout, so a one-sided edit (which would still be a valid spec and pass each repo's own CI) gets caught. The backend carries the same list and comparison. The one part it doesn't share is `fingerprint`, because this repo can pair with either backend (Node or PHP), and the two serialise YAML differently.
- `scripts/spec-headers.ts` — Defines the `// requires-module: a, b` header that cross-module specs carry, and the check that keeps it accurate. The header is a one-line fact that imports cannot show: which modules' data a spec borrows. It also gives a starting point when removing a module by hand (`git grep "requires-module:.*\bnotes\b"`). Further guidance is in `docs/understand/modules-adding-and-deleting.md`.
- `scripts/tailwind-build.ts` — Builds Tailwind classes from `src/styles/main.css` the way Vite would, but without Vite. It compiles the entry stylesheet once using Tailwind v4's public `compile()` API, then turns any list of candidate class names into the CSS Tailwind generates for them. Candidates Tailwind doesn't recognize produce no output.
- `scripts/testing/github-artifacts.ts` — Decides which uploaded GitHub Actions artifact a `pull-*` script should download: the newest unexpired artifact of a given name, produced by a run on `main`. It is shared by the mutation report and the Lighthouse baseline. The module is pure. It does no GitHub calls and writes no files.
- `scripts/testing/pull-artifact.ts` — Downloads the newest artifact uploaded by a scheduled GitHub Actions run and copies chosen files from it into the local checkout. It is the GitHub half of the `pull-*` scripts. Scheduled runs have no write access, so they upload their results as artifacts instead of committing them. Requires the GitHub CLI, logged in with `gh auth login`.
- `scripts/testing/report-results.ts` — A CLI script (`npm run test:report`) that reads a test runner's JSON report (Jest `--json` or Vitest `json` reporter, which share a shape) and prints a per-module summary: tests, failures and time. It also lists the slowest suites and tests, and names each failure by module. It exists because the other test tooling is layer-shaped (`test:unit`, `test:contract`, CI jobs) and can't say which module owns a red build or what a module's tests cost.
>>>>>>> core

---
[[target-repo_INDEX|← target-repo index]]
