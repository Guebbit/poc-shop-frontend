---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: scripts/e2e/
files: 34
<<<<<<< HEAD
updated: 2026-12-14T15:16:41.999828+00:00
=======
updated: 2026-12-19T06:51:54.882397+00:00
>>>>>>> core
---

# scripts/e2e/

## Purpose

<<<<<<< HEAD
`scripts/e2e/` holds the Node-side and pure-logic support code for the project's Cypress end-to-end suite. It covers three things: launching and sharding runs, making runs trustworthy (watchdogs, verdicts, flaky reporting, guards), and the helpers that let one spec run against both the demo and live profiles. Most files are deliberately free of Cypress and DOM dependencies and sit outside `tests/support/e2e/`, so the unit suite can test them without a browser.

## Key parts

- **Sharding and run orchestration**
  - `run-shards.ts`: worker behind `npm run test:e2e`. It runs parallel `cypress run` shards against one built bundle, each with its own seeded demo backend.
  - `shard-balancer.ts`: LPT bin-packing of specs into shards.
  - `spec-durations.ts`: supplies per-spec durations to the balancer.
  - `write-spec-seconds.ts`: refreshes the committed median weights.
  - `shard-process.ts`: runs a shard under a no-progress watchdog.
  - `shard-verdict.ts`: decides whether a shard really passed.
  - `live-shard.ts` and `print-live-shard.ts`: compute and print the nightly live-profile slices for the CI matrix.
- **Configuration single sources of truth**
  - `cypress-spec-globs.ts`: where specs live.
  - `ports.ts`: the e2e ports, read from the environment at call time.
  - `with-ports.ts`: CLI wrapper that fills the `{E2E_APP_PORT}` and `{E2E_BACKEND_PORT}` placeholders.
  - `viewports.ts`: the layout-matrix device sizes.
  - `browser-launch.ts`: pure launch tweaks that `cypress.config.ts` composes into its single handler.
  - `module-tasks.ts`: merges the `e2eTasks` that modules export.
  - `antibot-backend.ts`: backend env and flag for the altcha antibot provider.
- **Run hygiene**
  - `flaky-report.ts` and `report-flaky.ts`: record and print tests that passed only after a retry. They never fail the run.
  - `live-rate-limit-guard.ts`: fails fast when live runs lack Redis-backed rate limits.
  - `reset-command.ts`: fills the scenario into `LIVE_RESET_COMMAND`.
- **Test-time helpers (pure)**
  - Mail: `mail-message.ts` converts Mailpit mail into the demo outbox shape, and `mail-filters.ts` picks the intended email.
  - Auth: `totp.ts` produces TOTP codes, and `device-session.ts` creates a server-side "second device" session.
  - Money and contract: `cents.ts` parses amounts to cents, `declared-statuses.ts` reads the HTTP statuses the OpenAPI contract declares for an operation, and `contract-mismatch.ts` detects the contract-mismatch `console.error`.
  - Failure formatting: `step-prefix.ts` adds the `cy.step()` prefix to failure messages.
- **Visual and layout rules**: `layout-findings.ts`, `touch-findings.ts` and `shot-size.ts`. These are the browser-free rules for the layout sweep, touch reachability and screenshot-baseline validity.
- **Webhook receivers**
  - `webhook-sink.ts` and `webhook-tls.ts`: the HTTPS sink for the demo profile, with its test CA and leaf certificate.
  - `webhook-tester.ts`: reads captures from the live profile's `webhook-tester` in the same shape.
  - `webhook-demo-secret.ts`: the public demo signing secret.

## How it connects

- The files are consumed mainly by `cypress.config.ts` at the repo root, by the Cypress support code in `tests/support/e2e/`, by the unit suite, and by the `e2e-live.yml` CI workflow and `npm` scripts. The repo root holds that config and `.env-example`, where the port variables are documented.
- `module-tasks.ts` discovers `e2eTasks` in `src/modules/<name>/tests/e2e/tasks.ts`, so modules contribute Cypress tasks without the config naming them. Those modules are not enumerated here, so the exact link to `src/modules/account/` and `src/modules/users/` is not detailed.
- `webhook-demo-secret.ts` mirrors the paired demo backend's `WEBHOOK_DEMO_SECRET`. `declared-statuses.ts` reads the OpenAPI YAML contract.
- `docs/` holds design and build docs that some files point to, for example the viewport rationale and the "e2e-ports" section.
- It sits alongside the wider `scripts/` tooling, and `scripts/audit/` is a related neighbour in the dependency graph. The provided evidence does not say what the two share.

## Where to start

- `run-shards.ts`, with `shard-balancer.ts`: these show how `npm run test:e2e` turns the spec set into parallel, balanced Cypress runs.
- `cypress-spec-globs.ts` and `ports.ts`: small files that define the shared conventions (spec location and ports) that the rest of the module depends on.
=======
`scripts/e2e/` holds the Node-side tooling around the Cypress end-to-end suite. It covers sharding specs across parallel demo backends, guarding and reporting runs (watchdogs, verdicts, flaky-test reports), and nightly live-profile orchestration. It also supplies pure, browser-free helpers (TOTP, mail parsing, webhook receivers, layout and touch rules) that specs and `cypress.config.ts` import. Most files are deliberately free of Cypress and DOM dependencies so the unit suite can test them directly.

## Key parts

- **Shard orchestration**
  - `run-shards.ts` is the worker behind `npm run test:e2e`. It runs specs in parallel shards against one `vite preview` bundle, with a demo backend per shard.
  - `shard-balancer.ts` does the LPT bin-packing.
  - `spec-durations.ts` and `write-spec-seconds.ts` supply and refresh the measured durations.
  - `shard-process.ts` runs a shard under a no-progress watchdog.
  - `shard-verdict.ts` decides whether a shard really passed.
- **Live profile**
  - `live-shard.ts` and `print-live-shard.ts` compute and print the nightly CI slices.
  - `touched-specs.ts` picks the specs a PR should run.
  - `live-rate-limit-guard.ts` is a pre-flight check for `NODE_RATE_LIMIT_REDIS_URL`.
  - `reset-command.ts` expands the `LIVE_RESET_COMMAND` template for scenario restores.
- **Config and environment**
  - `ports.ts` is the single source for e2e ports, read at call time from env vars.
  - `with-ports.ts` substitutes the port placeholders in command arguments.
  - `cypress-spec-globs.ts` defines where specs live.
  - `viewports.ts` defines the layout matrix of device sizes.
  - `browser-launch.ts` adjusts browser launch options.
  - `antibot-backend.ts` turns on the self-hosted `altcha` antibot provider.
  - `module-tasks.ts` discovers per-module `e2eTasks` files under `src/modules/<name>/`.
- **Run reporting**
  - `flaky-report.ts` and `report-flaky.ts` record retry-passes and print them.
  - `step-prefix.ts` formats the `[step: <name>]` failure prefix.
  - `contract-mismatch.ts` detects the app's contract-mismatch `console.error`.
  - `declared-statuses.ts` checks stubbed statuses against the OpenAPI contract.
  - `shot-size.ts` rejects screenshots whose size doesn't match the viewport.
- **Journey helpers**
  - `totp.ts` generates TOTP codes with `otplib`.
  - `device-session.ts` creates a second-device login for session-revocation specs.
  - `mail-message.ts` and `mail-filters.ts` normalise Mailpit mail into the demo outbox shape and select the right email.
  - `layout-findings.ts` and `touch-findings.ts` are pure judges for findings that collectors in `tests/support/e2e/` produce.
- **Webhook receivers**
  - `webhook-sink.ts` and `webhook-tls.ts` are the demo profile's HTTPS sink and its test CA material.
  - `webhook-tester.ts` reads the live profile's `webhook-tester` into the same shape.
  - `webhook-demo-secret.ts` holds the public signing secret of the seeded demo subscription.

## How it connects

- The code is consumed mainly by `cypress.config.ts` at the repository root and by the support code in `tests/support/e2e/`. Both import the shared constants and pure helpers. It is also called from CI workflows such as `e2e-live.yml` and from `package.json` scripts (`npm run test:e2e`, `e2e:spec-seconds`).
- It sits alongside sibling tooling in `scripts/`. `scripts/audit/` and `scripts/lighthouse/` are linked in the dependency graph. `shard-balancer.ts` follows the same pure-logic split as `scripts/mutation/baseline.ts`.
- It targets the app's backend and modules:
  - `src/modules/<name>/` modules contribute their own e2e task files, which `module-tasks.ts` discovers.
  - The account and users modules are exercised through the session, TOTP and device helpers.
  - The locales module relates to the language metadata that `mail-filters.ts` matches on.
  - `src/infrastructure/http/` and `src/infrastructure/utils/` are linked in the graph. The scripts here talk to the demo or live backend over HTTP, and `webhook-demo-secret.ts` mirrors the backend's `WEBHOOK_DEMO_SECRET`.

## Where to start

- `run-shards.ts` shows how a local e2e run is orchestrated end to end. It uses `shard-balancer.ts`, `shard-process.ts` and `shard-verdict.ts`.
- `ports.ts` and `cypress-spec-globs.ts` are the small shared-config files that many other files rely on.
>>>>>>> core

## Connected modules
```mermaid
flowchart LR
    m_scripts_e2e["scripts/e2e/"]
<<<<<<< HEAD
    m_docs["docs/<br/>25 files"]
    m_scripts["scripts/<br/>71 files"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
=======
    m_scripts["scripts/<br/>25 files"]
    m_scripts_audit["scripts/audit/<br/>39 files"]
    m_scripts_lighthouse["scripts/lighthouse/<br/>13 files"]
    m_src_infrastructure_http["src/infrastructure/http/<br/>19 files"]
    m_src_infrastructure_utils["src/infrastructure/utils/<br/>20 files"]
    m_src_modules_account["src/modules/account/<br/>99 files"]
>>>>>>> core
    m_src_modules_locales["src/modules/locales/<br/>44 files"]
    m_src_modules_users["src/modules/users/<br/>34 files"]
    m_scripts_e2e --- m_docs
    m_scripts_e2e --- m_scripts
    m_scripts_e2e --- m_scripts_audit
    m_scripts_e2e --- m_src_infrastructure
    m_scripts_e2e --- m_src_modules_account
    m_scripts_e2e --- m_src_modules_locales
    m_scripts_e2e --- m_src_modules_users
    style m_scripts_e2e stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs|docs/]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_locales|src/modules/locales/]] · [[target-repo_src_modules_users|src/modules/users/]]

## Files
<<<<<<< HEAD
- `scripts/e2e/antibot-backend.ts` — Defines the environment and CLI flag for booting the demo backend with its human-challenge (antibot) provider switched on. It uses `altcha`, a self-hosted proof-of-work provider that needs no vendor or network. The same definition is shared so every antibot-capable entry point boots an identical backend.
- `scripts/e2e/browser-launch.ts` — Holds the pure functions that adjust how a browser is launched for Cypress e2e runs. Cypress keeps only the last `before:browser:launch` handler registered, so all launch tweaks live here and `cypress.config.ts` composes them into that single handler. Two tweaks exist: window size and the pointer a headless Chromium reports.
- `scripts/e2e/cents.ts` — Turns the text of a money element into an integer count of cents, whatever the locale formatting. This lets end-to-end tests compare amounts without caring how they are spelled (`€1,234.50` vs `1.234,50 €`). It is pure and lives outside `tests/support/e2e/` on purpose, so the unit suite can test it without a browser (the same split `mail-message.ts` makes).
- `scripts/e2e/contract-mismatch.ts` — Holds the pure predicate that decides whether a single `console.error` call is the app's contract-mismatch diagnostic. The global Cypress hook turns that line into a failed test. It has no Cypress or window dependency, so a unit test can pin its cases directly.
- `scripts/e2e/cypress-spec-globs.ts` — Single source of truth for where Cypress specs live. Several consumers must agree on the spec set but cannot import from each other's world, so this file exports the glob constants they share. A mismatch fails silently. Cypress intersects `--spec` with `specPattern`, so a spec outside the pattern can't be run even when named explicitly. A glob that is too shallow just schedules fewer specs while the run stays green.
- `scripts/e2e/declared-statuses.ts` — Determines which HTTP statuses the OpenAPI contract declares for a single operation. It guards stubbed failure rows in e2e tests. A stub that answers a status the contract never lists for that operation tests a branch the server cannot produce, which is spec drift. The function is pure over the YAML text, so unit tests can cover it without a browser.
- `scripts/e2e/device-session.ts` — Creates a "second device" for end-to-end journeys, entirely server-side. It logs in with Node `fetch` and keeps its own session cookie (and, in `jwt` mode, access token), so the Cypress page's own session is untouched. The kept cookie lets a spec prove that a logout-everywhere or password reset really revoked the device, because a later refresh fails. It is free of Cypress and sits outside `tests/support/e2e/`, so the unit suite can test it without a browser.
- `scripts/e2e/flaky-report.ts` — Collects and reports e2e tests that passed only after a retry. Cypress is configured to allow one retry in `cypress run`, which would otherwise let flaky tests go green silently. This module records each retry-pass to a shared JSONL file and prints the list at the end of a run. It is deliberately fail-soft: it reports a warning and never fails the run.
- `scripts/e2e/layout-findings.ts` — Holds the browser-free rules of the layout sweep: what a layout finding is, which findings block a run, how a test case accepts a finding, and how a failure message reads. The module doc says it is split from the DOM-side collector so these rules can be unit tested without a DOM.
- `scripts/e2e/live-rate-limit-guard.ts` — A pre-flight guard for live-profile end-to-end runs. The backend keeps rate-limit counters in Redis only when `NODE_RATE_LIMIT_REDIS_URL` is set; otherwise they live in the server process, where the between-spec reseed (`LIVE_RESET_COMMAND`, run through `cy.exec`) cannot clear them. `cy.exec` swallows the reseed's warning, so the run would otherwise fail late (the seeded customer's sixth card payment gets a 429 and the journey times out waiting for `payment-status`). This guard fails fast with a single clear error instead.
- `scripts/e2e/live-shard.ts` — Decides which spec files each CI matrix job runs in the nightly live E2E run. Live shards can't share a database, so each job has its own services and runs its slice sequentially. This file only computes the slices, using the same balancing as the demo shards so slices finish at about the same time.
- `scripts/e2e/mail-filters.ts` — Provides matcher functions that pick out the specific email a spec means from those sent to an address. The demo outbox records the template and language of each send, while a live SMTP inbox records only the rendered message. Each matcher therefore defines what it does when the email lacks that data, so one spec runs on both profiles. The file is pure and sits outside `tests/support/e2e/` so the unit suite can test the rules without a browser.
- `scripts/e2e/mail-message.ts` — Converts a rendered email fetched from Mailpit (the SMTP inbox used in CI) into the same shape the demo backend's outbox uses (`lines` such as `code: …` and `linkUrl: …`, plus a `token`). This lets one e2e spec run against both the demo and live profiles. It is pure and lives outside `tests/support/e2e/` so the unit suite can test the parsing without a browser. The Cypress commands that fetch from Mailpit live in `tests/support/e2e/commands.ts`.
- `scripts/e2e/module-tasks.ts` — Discovers and merges the Node-side Cypress tasks that individual modules contribute. A module that needs a task exports `e2eTasks` from `src/modules/<name>/tests/e2e/tasks.ts`. Deleting the module removes its tasks, and `cypress.config.ts` does not have to name any of them. The file does not depend on Cypress, so the unit suite can test it without a browser.
- `scripts/e2e/ports.ts` — Single source of truth for every port a local e2e run listens on. Each port is read from its own environment variable (documented in `.env-example` under "e2e ports"), with today's number as the default. Values are read at call time, not import time, because launchers load `.env` after their imports have run.
- `scripts/e2e/print-live-shard.ts` — A CLI script (run with `tsx`) that prints one nightly live E2E slice as a comma-separated `--spec` value. The `e2e-live.yml` matrix feeds its output to `npm run test:e2e:live`. It also supports an `antibot` run, and an `all <count>` mode that prints every slice from a single read of the durations data.
- `scripts/e2e/report-flaky.ts` — A small `tsx` executable that prints the tests from the last Cypress run that passed only on a retry (flaky tests). It exists for runs that do not go through `run-shards.ts`, such as the live profile or a single spec. A CI step calls it after Cypress, regardless of Cypress's outcome.
- `scripts/e2e/reset-command.ts` — Turns the `LIVE_RESET_COMMAND` template into the concrete command that `cy.restore(scenario)` runs. The template carries a `{scenario}` placeholder where the backend takes the scenario name as a positional argument. `{backend}` and `{describeTo}` are already filled in earlier by another script. The scenario varies per call, so it is filled in here at restore time.
- `scripts/e2e/run-shards.ts` — Worker behind `npm run test:e2e`. It runs the Cypress e2e specs as several parallel `cypress run` processes against one built (`vite preview`) bundle, instead of one slow sequential run. Each shard gets its own seeded demo backend with an in-memory Mongo, so `cy.restore()` in one shard cannot disturb another. Balancing is done locally, without Cypress Cloud.
- `scripts/e2e/shard-balancer.ts` — The pure, unit-testable half of `run-shards.ts`: it holds the table of measured per-spec durations and the LPT (longest-processing-time) bin-packing that assigns spec files to shards. It was split out so the balancing logic can be tested directly, separate from process orchestration.
- `scripts/e2e/shard-process.ts` — Runs a single E2E shard's command (e.g. Cypress via `npx`) under a no-progress watchdog. A hung Cypress prints nothing and never exits, which once stalled the gate for over an hour. This file kills the process if it stays silent for too long. The child runs in its own process group, so the kill reaches Cypress and the browser as well as the `npx` wrapper.
- `scripts/e2e/shard-verdict.ts` — The pure decision logic for "did this E2E shard really pass". It folds exit code, signal, hang status and the number of specs Cypress reported finishing into one verdict. It exists because a shard killed externally, or hung until a wrapper gave up, can exit 0 with most specs never run, and trusting the exit code alone produced a green gate.
- `scripts/e2e/shot-size.ts` — Guards the E2E screenshot baselines against bad captures. It compares a screenshot's pixel size with the page's own viewport size and explains why the shot can't stand for that viewport. It exists so that a clipped or wrongly scaled screenshot is never recorded as a baseline.
- `scripts/e2e/spec-durations.ts` — Supplies per-spec-path measured durations to the e2e shard balancer. Cypress runs append each spec's wall-clock time to a JSONL report. This module reads that report back and combines it with committed median weights and the hand-written `SECONDS` table, so specs are weighed by their real cost and not by a basename shared across modules (e.g. the 15 `a11y.cy.ts` files).
- `scripts/e2e/step-prefix.ts` — Defines how a failure message is labeled with the `cy.step()` it occurred in: a `[step: <name>]` prefix on the first line. It is kept as a pure function so it can be unit-tested without Cypress. The `fail` event that calls it can't be asserted on from inside a spec, because a global handler that rethrows also ends the test.
- `scripts/e2e/totp.ts` — Produces the six-digit TOTP code an authenticator app would show for a secret, so end-to-end journeys can enrol a TOTP secret and later sign in with it. It has no Cypress dependency and sits outside `tests/support/e2e/` so unit tests can cover it without a browser. It runs in Cypress' Node process (via `cy.task('totpCode')`) rather than in the browser bundle, and uses the same `otplib` major version as the verifying backend.
- `scripts/e2e/touch-findings.ts` — A pure, DOM-free classifier for touch reachability: given plain `TouchProbe` records describing a page, it reports what a finger cannot reach (hover-only or hidden things). The collector in `tests/support/e2e/touch.ts` reads the live page into probes. This file holds only the rules, so they can be unit tested without a DOM.
- `scripts/e2e/viewports.ts` — Single source of truth for the "layout matrix": the device sizes every browser suite lays the app out at. It is pure data (no `cy`, no DOM), so the Cypress support code, `cypress.config.ts`, Vitest and Node report tools can all import it. Sizes are defined here and nowhere else. The file's header points to a design doc for the rationale behind each band, but that doc is not part of this page.
- `scripts/e2e/webhook-demo-secret.ts` — Exports the signing secret of the seeded demo webhook subscription. The value mirrors the paired backend's `WEBHOOK_DEMO_SECRET` (in that backend's `scenarios/webhooks.ts`), a fixed, public demo value. The file is deliberately standalone so browser-run journeys can import the secret without pulling in Node-only modules.
- `scripts/e2e/webhook-sink.ts` — An HTTPS webhook receiver hosted inside the Cypress node process for the demo profile. The demo backend has no message broker, so nothing delivers webhooks on its own. An admin can replay a delivery, though, and that POSTs synchronously to the subscription's URL. The seeded subscription points at `NODE_WEBHOOK_DEMO_SINK_URL`, and this sink is the listener behind that URL. Specs can read what arrived and check its signature. It is free of Cypress, so the unit suite can test it.
- `scripts/e2e/webhook-tester.ts` — Reads what a `webhook-tester` session has captured, for the live E2E profile. The live profile runs the real `tarampampam/webhook-tester` container behind a TLS proxy, and the backend's seeded subscription points at one of its sessions. This file converts the tester's HTTP API output into the same shape the demo profile's sink (`scripts/e2e/webhook-sink.ts`) answers in, so journeys can read both receivers the same way. It has no Cypress dependency, so the unit suite can test it.
- `scripts/e2e/webhook-tls.ts` — Holds the TLS material for the demo webhook sink: a test CA and a leaf certificate for `127.0.0.1` signed by that CA. Webhook URLs are always `https://`, so a loopback receiver needs a certificate the backend trusts. This file loads the PEM files once so the code that serves and the code that reads them share the same copies.
- `scripts/e2e/with-ports.ts` — A small CLI wrapper that runs a command after substituting the e2e port placeholders `{E2E_APP_PORT}` and `{E2E_BACKEND_PORT}` in its arguments. It exists because `npm run` doesn't read `.env` and a `package.json` script can't express a default value. Scripts such as `start-server-and-test` URLs and `vite preview --port` can therefore name a port with a placeholder, and this wrapper fills in the number. The source file's `@see` tag points to an "e2e-ports" section in a run-locally build doc.
- `scripts/e2e/write-spec-seconds.ts` — A CLI script (run via `npm run e2e:spec-seconds -- --mode <jwt|cookie> [<durations.jsonl>]`) that refreshes one session mode's table in the spec-seconds JSON file (`SPEC_SECONDS_FILE`) from an E2E durations report. It records the median seconds per functional spec so the committed weights stay current. The default report is `reports/e2e/durations.jsonl`, or the nightly's `e2e-durations-*-<mode>` artifacts concatenated into one file.
=======
- `scripts/e2e/antibot-backend.ts` — Defines the environment and CLI flag for booting the demo backend with its human-challenge (antibot) provider switched on. It uses the self-hosted `altcha` proof-of-work provider, so no vendor or network is needed. It exists so the demo shard, the single-process demo backend, and the live workflow's antibot matrix entry all boot the same configuration.
- `scripts/e2e/browser-launch.ts` — Holds the pure functions that adjust a browser's launch options for Cypress e2e runs. Cypress keeps only the last `before:browser:launch` handler registered, so all launch tweaks live here and `cypress.config.ts` composes them inside its single handler. There are two seams: the window size and the pointer a headless Chromium reports.
- `scripts/e2e/contract-mismatch.ts` — Holds the pure predicate that decides whether a single `console.error` call is the app's contract-mismatch diagnostic. The global Cypress hook turns that line into a failed test. The file has no Cypress or `window` dependency, so a unit test can cover the edge cases directly.
- `scripts/e2e/cypress-spec-globs.ts` — Single source of truth for where Cypress specs live. The spec set is needed in several places that can't import from each other, and a wrong glob fails silently: a spec outside `specPattern` can't be run even when named with `--spec`, and a glob that is too shallow schedules fewer specs while the run still passes. The file defines the globs once, as constants.
- `scripts/e2e/declared-statuses.ts` — Answers which HTTP statuses the OpenAPI contract declares for one operation. It guards stubbed failure rows in E2E tests. A stub that returns a status the contract never lists for that operation tests a branch the server can't produce, which is spec drift. The function is pure over the YAML text, so unit tests can cover it without a browser.
- `scripts/e2e/device-session.ts` — Creates a "second device" server-side for Cypress E2E journeys: a login with its own session cookie (and, in `jwt` mode, access token), made via plain Node `fetch` (no cookie jar), so the browser page's own session is untouched. The kept cookie is what lets specs prove that a logout-everywhere or password reset revokes a session, by showing a later refresh fails. It is Cypress-free so unit tests can cover it without a browser.
- `scripts/e2e/flaky-report.ts` — Collects and reports e2e tests that passed only after a retry. Cypress is configured to allow one retry in `cypress run`, which would otherwise let flaky tests go green silently. This module records each retry-pass to a shared file and prints the list at the end of the run. It is deliberately fail-soft: it surfaces warnings but never fails the run.
- `scripts/e2e/layout-findings.ts` — Holds the layout sweep's rules that need no browser. These rules cover what a finding is, which findings block a run, how a case accepts one, and how a failure message reads. The DOM-facing collector (`collectLayoutFindings` in `tests/support/e2e/layout-checks.ts`) produces findings, and this file judges them. The split keeps the rules unit-testable without a DOM.
- `scripts/e2e/live-rate-limit-guard.ts` — A pre-flight guard for the live Cypress E2E profile. It refuses to start a live run unless `NODE_RATE_LIMIT_REDIS_URL` is set in the current shell. Without that variable, the backend keeps rate-limit counters in its own process memory, where the between-spec reseed (`LIVE_RESET_COMMAND`, run via `cy.exec`) cannot clear them. The reseed warns about this, but `cy.exec` swallows the warning. The run then fails later, when the seeded customer's sixth card payment gets a 429 and the journey times out waiting for `payment-status`. The guard replaces that late failure with one clear error at the start of the run.
- `scripts/e2e/live-shard.ts` — Decides which spec files each CI matrix job runs in the nightly live E2E run. Live shards can't share a database, so each job has its own services and runs its slice sequentially. This file only computes the slices. It balances them with the same logic as the demo shards (`shard-balancer.ts`) so the slices finish at about the same time.
- `scripts/e2e/mail-filters.ts` — Provides matcher functions that choose which of an address's emails a spec means, for use as the `matches` argument of `cy.emailTo(address, matches)`. The demo outbox records a send's template and language, but a live SMTP inbox only has the rendered message. Each matcher therefore defines what it does when that metadata is missing, so one spec can run on both profiles. The file is pure and sits outside `tests/support/e2e/` so the unit suite can test the rules without a browser.
- `scripts/e2e/mail-message.ts` — Converts a message fetched from Mailpit (the SMTP inbox used in CI with a live backend) into the same shape the demo backend's outbox already provides: `lines` (`code: …`, `linkUrl: …`) and a `token`. This lets one e2e spec run against both profiles. The module is pure and lives outside `tests/support/e2e/` so the unit suite can test the parsing without a browser.
- `scripts/e2e/module-tasks.ts` — Discovers and merges the Node-side Cypress tasks that individual modules contribute, so `cypress.config.ts` doesn't have to list them. A module that needs a task adds a tasks file under its own folder in `src/modules/<name>/` and exports `e2eTasks`. Removing the module removes its tasks. The file has no Cypress dependency, so unit tests can exercise it without a browser.
- `scripts/e2e/ports.ts` — Single source of truth for every port a local e2e run listens on. Each port comes from its own environment variable (documented in `.env-example` under "e2e ports"), with today's number as the default. Values are read at call time, not import time, because launchers load `.env` after their imports have run.
- `scripts/e2e/print-live-shard.ts` — A CLI script (run with `tsx`) that prints one nightly live-E2E slice as a comma-separated list of spec files, suitable for Cypress's `--spec` argument. It is used by the `e2e-live.yml` matrix, which passes the output to `npm run test:e2e:live`.
- `scripts/e2e/report-flaky.ts` — A small `tsx` executable that prints the tests from the last Cypress run that passed only on a retry (flaky tests). It exists for runs that do not go through `run-shards.ts`, such as the live profile or a single spec. A CI step calls it after Cypress, whatever the Cypress outcome.
- `scripts/e2e/reset-command.ts` — Turns the `LIVE_RESET_COMMAND` template into the concrete command to run for a scenario restore. The command carries a `{scenario}` placeholder where the backend expects the scenario name as a positional argument. `{backend}` and `{describeTo}` are filled in earlier, so the scenario, which varies per call, is substituted here at restore time.
- `scripts/e2e/run-shards.ts` — Worker behind `npm run test:e2e`. It runs the Cypress e2e specs in parallel shards against one built (`vite preview`) bundle instead of a dev server, so shard count doesn't affect timing. Each shard gets its own demo backend with an in-memory Mongo, so shards can't reset each other's data. Specs are balanced across shards by measured durations to cut wall-clock time.
- `scripts/e2e/shard-balancer.ts` — The pure, unit-testable half of `run-shards.ts`. It holds the measured per-spec duration table and the LPT (longest-processing-time) bin-packing that assigns e2e spec files to shards. The balancing logic is separated from the process orchestration in `run-shards.ts` so it can be tested directly, the same shape `scripts/mutation/baseline.ts` uses for its pure ratchet logic.
- `scripts/e2e/shard-process.ts` — Runs a single E2E shard's process under a no-progress watchdog. It exists because a hung Cypress prints nothing and never exits, which once left the gate stuck for over an hour. The child is spawned in its own process group so a kill reaches Cypress and the browser, not just the `npx` wrapper.
- `scripts/e2e/shard-verdict.ts` — Pure logic that decides whether an E2E (Cypress) shard really passed. It combines exit code, terminating signal, watchdog "hung" flag, and the number of specs Cypress reported finishing into a single verdict. It exists because a shard killed externally, or hung until a wrapper gave up, can exit 0 with most specs never run, so trusting the exit code alone produced a green gate.
- `scripts/e2e/shot-size.ts` — Guards against recording a screenshot that doesn't match its viewport as an e2e baseline. It compares the PNG's dimensions with the page's own `innerWidth` × `innerHeight` and returns a human-readable reason when they differ. The check runs before any baseline logic, including update mode, so a bad shot can never be recorded.
- `scripts/e2e/spec-durations.ts` — Supplies per-spec measured durations to the e2e shard balancer, keyed by the spec's full repo-relative path rather than its basename. Cypress's `after:spec` hook appends each spec's duration to a JSONL report, and this module reads that report back. It also reads and builds the committed median weights file, so the balancer improves as real runs accumulate and still works on a CI runner with no history.
- `scripts/e2e/step-prefix.ts` — Defines how a `cy.step()` name is attached to a failure message: as a `[step: <name>]` prefix on the first line. It is kept pure (no Cypress dependency) so it can be unit-tested. The Cypress `fail` event that calls it can't be asserted on from inside a spec, because a global handler that rethrows also ends the test.
- `scripts/e2e/totp.ts` — Generates the six-digit TOTP codes an authenticator app would show, so Cypress journeys can enrol a TOTP secret and then sign in with it. It has no Cypress dependency and lives outside `tests/support/e2e/`, so unit tests can cover it without a browser. It runs in Cypress' Node process, which keeps the crypto library out of the browser bundle. It uses `otplib`, the same library and major version as the verifying backend.
- `scripts/e2e/touch-findings.ts` — A pure, DOM-free classifier for touch reachability: it takes plain `TouchProbe` records describing a page's elements and returns findings for things a finger cannot reach (no hover on touch). The collector that reads the live page lives in `tests/support/e2e/touch.ts`. Splitting the two keeps the rules unit-testable.
- `scripts/e2e/touched-specs.ts` — A CLI script that prints, as a comma-separated `--spec` value, the live Cypress specs a pull request has reason to run. It prints nothing when no spec applies. `e2e-live.yml` passes the output to `npm run test:e2e:live` when ci.yml supplies `touched-base`. The full run stays on the `e2e-live.yml` cron, and a push keeps the `@smoke` tier.
- `scripts/e2e/viewports.ts` — Single source of truth for the "layout matrix": the device sizes every browser suite lays the app out at. It is pure data (no `cy`, no DOM), so Cypress support code, `cypress.config.ts`, Vitest and Node report tools can all import it. The file's header says the reasoning behind each size and the band it stands for is documented separately.
- `scripts/e2e/webhook-demo-secret.ts` — Exports the signing secret of the seeded demo webhook subscription as a single constant. It mirrors the backend's `WEBHOOK_DEMO_SECRET` (defined in the paired backend's webhooks scenario), which is a fixed, public demo value. It sits in its own file so browser-run journeys can import it without pulling in Node-only code.
- `scripts/e2e/webhook-sink.ts` — An HTTPS webhook receiver hosted inside the Cypress node process for the demo profile. The demo backend has no message broker, but an admin can replay a delivery, which POSTs synchronously to the subscription URL (`NODE_WEBHOOK_DEMO_SINK_URL`). This file is the listener behind that URL, so specs can read what arrived and check its signature. It exists because the demo profile runs without Docker, so the live profile's `webhook-tester` is not available. It is free of Cypress imports and sits outside `tests/support/e2e/` so the unit suite can test it.
- `scripts/e2e/webhook-tester.ts` — Reads what a `webhook-tester` session has captured, which is the live profile's webhook receiver. The demo profile hosts its own sink (`webhook-sink.ts`). The live profile runs the real `tarampampam/webhook-tester` container behind a TLS proxy. This file converts the tester's HTTP API output into the same shape the sink returns, so a journey can read either receiver the same way. It does not depend on Cypress, so the unit suite can test it directly.
- `scripts/e2e/webhook-tls.ts` — Holds the TLS material for the demo webhook sink: a test CA and a leaf certificate for `127.0.0.1` signed by that CA. Webhook URLs are always `https://`, so a loopback receiver needs a certificate the backend trusts. The file reads the PEM files once and exports them in the shape `node:https` options expect, so the serving code and the reading code share one reading of the files.
- `scripts/e2e/with-ports.ts` — A small CLI wrapper that runs another command after substituting the e2e port placeholders `{E2E_APP_PORT}` and `{E2E_BACKEND_PORT}` in its arguments. `npm run` doesn't read `.env` and `package.json` scripts can't express defaults. This script lets scripts such as `start-server-and-test` URLs or `vite preview --port` name a port through a placeholder, and the real number is filled in at run time.
- `scripts/e2e/write-spec-seconds.ts` — A `tsx` CLI script that refreshes one session mode's table in the spec-seconds JSON file (`SPEC_SECONDS_FILE`, exported by `spec-durations.ts`) from an E2E durations report. It is the worker behind `npm run e2e:spec-seconds`. Run it as `npm run e2e:spec-seconds -- --mode <jwt|cookie> [<durations.jsonl>]`. The report defaults to this checkout's `reports/e2e/durations.jsonl`, or can be the nightly's `e2e-durations-*-<mode>` artifacts concatenated into one file. The result is meant to be committed.
>>>>>>> core

---
[[target-repo_INDEX|← target-repo index]]
