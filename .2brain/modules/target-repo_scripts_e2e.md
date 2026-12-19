---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: scripts/e2e/
files: 35
updated: 2026-12-19T12:37:23.771442+00:00
---

# scripts/e2e/

## Purpose

`scripts/e2e/` holds the Node-side tooling for the Cypress end-to-end suite. It covers three areas:
- **Running and sharding:** launching the app and backend, splitting specs across parallel or CI-matrix shards, and judging whether a shard really passed.
- **Reporting:** flaky-test reports and spec-duration tables.
- **Helpers:** pure, browser-free logic that specs and support code share. Keeping that logic out of `tests/support/e2e/` lets the unit suite test it without a browser.

## Key parts

- **Sharding and orchestration**
  - `run-shards.ts` is the worker behind `npm run test:e2e`. It runs parallel `cypress run` shards against one built preview server, each with its own seeded in-memory demo backend.
  - `shard-balancer.ts` is the pure LPT bin-packing half. It uses the duration data supplied by `spec-durations.ts`.
  - `shard-process.ts` runs a shard under a no-progress watchdog and kills the whole process group.
  - `shard-verdict.ts` combines exit code, signal, hang status and finished-spec count into a pass/fail verdict.
  - `ports.ts` and `with-ports.ts` provide the single source of truth for e2e ports, and a wrapper that fills `{E2E_APP_PORT}` and `{E2E_BACKEND_PORT}` placeholders in commands.
  - `antibot-backend.ts` defines how the demo backend boots with the `altcha` antibot provider.
- **Live profile and CI**
  - `live-shard.ts` and `print-live-shard.ts` compute and print the nightly live slices.
  - `touched-specs.ts` prints the live specs a PR has reason to run.
  - `live-rate-limit-guard.ts` is a pre-flight check that fails fast when Redis-backed rate limits are missing.
  - `reset-command.ts` turns `LIVE_RESET_COMMAND` into the per-scenario restore command.
  - `cypress-spec-globs.ts` is the single definition of where spec files live.
- **Durations and flakiness**
  - `spec-durations.ts` and `write-spec-seconds.ts` read measured durations and refresh the committed per-mode median table.
  - `flaky-report.ts` and `report-flaky.ts` record and print tests that passed only after a retry. They are fail-soft and never fail the run.
- **Cypress configuration helpers**
  - `browser-launch.ts` holds the window-size and pointer tweaks that `cypress.config.ts` composes into its single `before:browser:launch` handler.
  - `module-tasks.ts` discovers and merges the per-module `src/modules/<name>/tests/e2e/tasks.ts` Node tasks.
- **Pure assertion and judging rules**
  - `layout-findings.ts`, `touch-findings.ts`, `shot-size.ts` and `viewports.ts` cover layout, touch reachability, screenshot-baseline guards and the device-size matrix.
  - `contract-mismatch.ts`, `declared-statuses.ts` and `step-prefix.ts` cover console-error detection, OpenAPI declared statuses, and `cy.step()` failure labels.
- **Journey helpers**
  - `cents.ts` parses money text into cents.
  - `totp.ts` produces TOTP codes.
  - `device-session.ts` creates a server-side "second device" session.
  - `mail-message.ts` and `mail-filters.ts` normalize Mailpit messages and pick the right email. They let one spec run on both the demo and live profiles.
- **Webhooks**
  - `webhook-sink.ts` is the HTTPS receiver for the demo profile, and `webhook-tls.ts` supplies its certificates.
  - `webhook-tester.ts` reads the real `webhook-tester` for the live profile and returns the same shape.
  - `webhook-demo-secret.ts` holds the public demo signing secret and is kept separate so browser code can import it.

## How it connects

- **Repository root:** `cypress.config.ts` imports the helpers here to build its handler and tasks. `package.json` scripts and the `e2e-live.yml` and `ci.yml` workflows call the CLI scripts (`run-shards.ts`, `print-live-shard.ts`, `touched-specs.ts`, `report-flaky.ts`, `with-ports.ts`). Ports are documented in `.env-example`.
- **`scripts/` and `scripts/audit/`:** these are sibling tooling. Their dependency edges to this module are not detailed in the evidence.
- **`src/modules/*` (account, locales, users) and `src/infrastructure/`:** the journey helpers (TOTP, device sessions, mail parsing, money/locale-formatted amounts) support the end-to-end flows of these modules. `module-tasks.ts` also loads tasks that any module contributes under `tests/e2e/`.
- **Browser-side support (`tests/support/e2e/`):** the DOM and `cy` collectors there (`layout-checks.ts`, `touch.ts`, `commands.ts`) read the live page or inbox. They feed the pure rules in this module.

## Where to start

- `run-shards.ts`: it shows how a local or CI e2e run is orchestrated end to end. It pulls in the balancer, watchdog, verdict and ports pieces.
- `ports.ts`: a small file that shows the module's conventions (call-time environment reads, a single source of truth). Most other files depend on those conventions.

## Connected modules
```mermaid
flowchart LR
    m_scripts_e2e["scripts/e2e/"]
    m_scripts["scripts/<br/>79 files"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_locales["src/modules/locales/<br/>44 files"]
    m_src_modules_users["src/modules/users/<br/>34 files"]
    m_scripts_e2e --- m_scripts
    m_scripts_e2e --- m_scripts_audit
    m_scripts_e2e --- m_src_infrastructure
    m_scripts_e2e --- m_src_modules_account
    m_scripts_e2e --- m_src_modules_locales
    m_scripts_e2e --- m_src_modules_users
    style m_scripts_e2e stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_locales|src/modules/locales/]] · [[target-repo_src_modules_users|src/modules/users/]]

## Files
- `scripts/e2e/antibot-backend.ts` — Defines the environment and CLI flag for booting the demo backend with its human-challenge (antibot) provider switched on. It uses `altcha`, a self-hosted proof-of-work provider that needs no vendor or network. The same definition is shared so every antibot-capable entry point boots an identical backend.
- `scripts/e2e/browser-launch.ts` — Holds the pure functions that adjust how a browser is launched for Cypress e2e runs. Cypress keeps only the last `before:browser:launch` handler registered, so all launch tweaks live here and `cypress.config.ts` composes them into that single handler. Two tweaks exist: window size and the pointer a headless Chromium reports.
- `scripts/e2e/cents.ts` — Turns the text of a money element into an integer count of cents, whatever the locale formatting. This lets end-to-end tests compare amounts without caring how they are spelled (`€1,234.50` vs `1.234,50 €`). It is pure and lives outside `tests/support/e2e/` on purpose, so the unit suite can test it without a browser (the same split `mail-message.ts` makes).
- `scripts/e2e/contract-mismatch.ts` — Holds the pure predicate that decides whether a single `console.error` call is the app's contract-mismatch diagnostic. The global Cypress hook turns that line into a failed test. It has no Cypress or window dependency, so a unit test can pin its cases directly.
- `scripts/e2e/cypress-spec-globs.ts` — Single source of truth for where Cypress spec files live. Several consumers need to agree on the spec set but can't share each other's code. This file defines the globs once, so a mismatch can't silently schedule fewer specs than intended or leave a spec outside Cypress's `specPattern`.
- `scripts/e2e/declared-statuses.ts` — Answers which HTTP statuses the OpenAPI contract declares for a single operation. It guards stubbed failure rows in e2e tests. A stub that returns a status the contract never lists for that operation tests a branch the server cannot produce, which is spec drift. The function is pure over the YAML text, so the unit suite can pin it without a browser.
- `scripts/e2e/device-session.ts` — Creates a "second device" for end-to-end journeys, entirely server-side. It logs in with Node `fetch` and keeps its own session cookie (and, in `jwt` mode, access token), so the Cypress page's own session is untouched. The kept cookie lets a spec prove that a logout-everywhere or password reset really revoked the device, because a later refresh fails. It is free of Cypress and sits outside `tests/support/e2e/`, so the unit suite can test it without a browser.
- `scripts/e2e/flaky-report.ts` — Collects and reports e2e tests that passed only after a retry. Cypress is configured to allow one retry in `cypress run`, which would otherwise let flaky tests go green silently. This module records each retry-pass to a shared JSONL file and prints the list at the end of a run. It is deliberately fail-soft: it reports a warning and never fails the run.
- `scripts/e2e/layout-findings.ts` — Holds the browser-free rules of the layout sweep: the shape of a finding, which findings block a run, how a test case can accept a finding, and how a failure message reads. The DOM-facing collector lives elsewhere (`collectLayoutFindings` in `tests/support/e2e/layout-checks.ts`). Keeping the judging logic here lets it be unit tested without a DOM.
- `scripts/e2e/live-rate-limit-guard.ts` — A pre-flight guard for live-profile end-to-end runs. The backend keeps rate-limit counters in Redis only when `NODE_RATE_LIMIT_REDIS_URL` is set; otherwise they live in the server process, where the between-spec reseed (`LIVE_RESET_COMMAND`, run through `cy.exec`) cannot clear them. `cy.exec` swallows the reseed's warning, so the run would otherwise fail late (the seeded customer's sixth card payment gets a 429 and the journey times out waiting for `payment-status`). This guard fails fast with a single clear error instead.
- `scripts/e2e/live-shard.ts` — Decides which spec files each CI matrix job runs in the nightly live E2E run. Live shards can't share a database, so each job has its own services and runs its slice sequentially. This file only computes the slices. It reuses the demo shards' balancing (`shard-balancer.ts`) so slices finish at about the same time.
- `scripts/e2e/mail-filters.ts` — Provides predicate factories ("matchers") used with `cy.emailTo(address, matches)` to pick which of an address's emails a Cypress spec means. The demo outbox records the template name and send language, while a live SMTP inbox records only the rendered message. Each matcher therefore defines a fallback for when the email lacks that data, so one spec runs on both profiles. The file is pure and lives outside `tests/support/e2e/` so unit tests can cover the rules without a browser.
- `scripts/e2e/mail-message.ts` — Converts a rendered email fetched from Mailpit (the SMTP inbox used in CI) into the same shape the demo backend's outbox uses (`lines` such as `code: …` and `linkUrl: …`, plus a `token`). This lets one e2e spec run against both the demo and live profiles. It is pure and lives outside `tests/support/e2e/` so the unit suite can test the parsing without a browser. The Cypress commands that fetch from Mailpit live in `tests/support/e2e/commands.ts`.
- `scripts/e2e/module-tasks.ts` — Discovers and merges the Node-side Cypress tasks that individual modules contribute. A module that needs a task adds `src/modules/<name>/tests/e2e/tasks.ts` exporting `e2eTasks`. Deleting the module removes its tasks, and `cypress.config.ts` never names them. The file doesn't import Cypress, so the unit suite can test it without a browser.
- `scripts/e2e/ports.ts` — Single source of truth for every port a local e2e run listens on. Each port is read from its own environment variable (documented in `.env-example` under "e2e ports"), with today's number as the default. Values are read at call time, not import time, because launchers load `.env` after their imports have run.
- `scripts/e2e/print-live-shard.ts` — A CLI script (run with `tsx`) that prints one nightly live E2E slice as a comma-separated `--spec` value. The `e2e-live.yml` matrix feeds its output to `npm run test:e2e:live`. It also supports an `antibot` run, and an `all <count>` mode that prints every slice from a single read of the durations data.
- `scripts/e2e/report-flaky.ts` — A small `tsx` executable that prints the tests from the last Cypress run that passed only on a retry (flaky tests). It exists for runs that do not go through `run-shards.ts`, such as the live profile or a single spec. A CI step calls it after Cypress, regardless of Cypress's outcome.
- `scripts/e2e/reset-command.ts` — Turns the resolved `LIVE_RESET_COMMAND` into the command that the e2e restore step actually runs. The command carries a `{scenario}` placeholder where the backend takes the scenario name as a positional argument. `{backend}` and `{describeTo}` are already filled in earlier, so only the per-call scenario is filled in here, at restore time.
- `scripts/e2e/run-shards.ts` — Worker behind `npm run test:e2e`. It runs the Cypress e2e specs as several parallel `cypress run` shards against ONE built preview server (`vite preview`, not a dev server, so shard count doesn't affect timing). Each shard gets its own seeded in-memory demo backend. Specs are balanced across shards by measured durations. It also supports running a single slice per CI runner.
- `scripts/e2e/shard-balancer.ts` — The pure, unit-testable half of `run-shards.ts`. It holds the measured per-spec duration table and the LPT (longest-processing-time) bin-packing that assigns e2e spec files to shards. It was split out so the balancing logic can be tested directly, separate from the process orchestration in `run-shards.ts`.
- `scripts/e2e/shard-process.ts` — Runs a single E2E shard's command as a child process under a no-progress watchdog. It exists because a hung Cypress prints nothing and never exits, which once stalled the gate for over an hour. The child runs in its own process group, so killing it also reaches Cypress and the browser, not just the `npx` wrapper.
- `scripts/e2e/shard-verdict.ts` — Pure logic that decides whether an E2E (Cypress) shard really passed. It combines exit code, terminating signal, watchdog hang status, and the number of specs Cypress reported finishing into one verdict. It exists because a shard killed from outside, or hung until a wrapper gave up, can exit 0 with most specs never run. Trusting the exit code alone made that a green gate.
- `scripts/e2e/shot-size.ts` — Guards the E2E screenshot baselines against bad captures. It compares a screenshot's pixel size with the page's own viewport size and explains why the shot can't stand for that viewport. It exists so that a clipped or wrongly scaled screenshot is never recorded as a baseline.
- `scripts/e2e/spec-durations.ts` — Supplies per-spec measured durations to the e2e shard balancer, keyed by each spec's full repo-relative path rather than its basename. Cypress processes append measured durations to a JSONL report on every run. The file also reads a committed table of median weights per session mode, and it resolves the final seconds-per-spec map the balancer uses.
- `scripts/e2e/step-prefix.ts` — Defines how a failure message is labeled with the `cy.step()` it occurred in: a `[step: <name>]` prefix on the first line. It is kept as a pure function so it can be unit-tested without Cypress. The `fail` event that calls it can't be asserted on from inside a spec, because a global handler that rethrows also ends the test.
- `scripts/e2e/totp.ts` — Produces the six-digit TOTP code an authenticator app would show for a secret, so end-to-end journeys can enrol a TOTP secret and later sign in with it. It has no Cypress dependency and sits outside `tests/support/e2e/` so unit tests can cover it without a browser. It runs in Cypress' Node process (via `cy.task('totpCode')`) rather than in the browser bundle, and uses the same `otplib` major version as the verifying backend.
- `scripts/e2e/touch-findings.ts` — A pure, DOM-free classifier for touch reachability: given plain `TouchProbe` records describing a page, it reports what a finger cannot reach (hover-only or hidden things). The collector in `tests/support/e2e/touch.ts` reads the live page into probes. This file holds only the rules, so they can be unit tested without a DOM.
- `scripts/e2e/touched-specs.ts` — A CLI script that prints, as a comma-separated `--spec` value, the live Cypress specs a pull request has reason to run. It prints nothing when no spec applies. `e2e-live.yml` passes the output to `npm run test:e2e:live` when ci.yml supplies `touched-base`. The full run stays on the `e2e-live.yml` cron, and a push keeps the `@smoke` tier.
- `scripts/e2e/viewports.ts` — Single source of truth for the "layout matrix": the device sizes every browser suite lays the app out at. It is pure data (no `cy`, no DOM), so the Cypress support code, `cypress.config.ts`, Vitest and Node report tools can all import it. Sizes are defined here and nowhere else. The file's header points to a design doc for the rationale behind each band, but that doc is not part of this page.
- `scripts/e2e/webhook-demo-secret.ts` — Exports the signing secret of the seeded demo webhook subscription. The value mirrors the paired backend's `WEBHOOK_DEMO_SECRET` (in `<paired-backend>/scenarios/webhooks.ts`), which is a fixed, public demo value. The file is kept separate so browser-run journeys can import the secret without pulling in Node-only modules.
- `scripts/e2e/webhook-sink.ts` — An HTTPS webhook receiver hosted by the Cypress node process for the demo profile. The demo backend has no message broker, so nothing delivers webhooks automatically. An admin can replay a delivery, though, and that POSTs synchronously to the subscription's URL. The seeded subscription points at `NODE_WEBHOOK_DEMO_SINK_URL`, and this sink is the listener behind that URL. Specs can read what arrived and check its signature. It is used instead of a real `webhook-tester` because the demo profile runs without Docker. The file has no Cypress dependency, so the unit suite can test it.
- `scripts/e2e/webhook-tester.ts` — Reads what a `webhook-tester` session has captured, for the live E2E profile. The live profile runs the real `tarampampam/webhook-tester` container behind a TLS proxy, and the backend's seeded subscription points at one of its sessions. This file converts the tester's HTTP API output into the same shape the demo profile's sink (`scripts/e2e/webhook-sink.ts`) answers in, so journeys can read both receivers the same way. It has no Cypress dependency, so the unit suite can test it.
- `scripts/e2e/webhook-tls.ts` — Holds the TLS material for the demo webhook sink: a test CA and a leaf certificate for `127.0.0.1` signed by that CA. Webhook URLs are always `https://`, so a loopback receiver needs a certificate the backend trusts. This file loads the PEM files once so the code that serves and the code that reads them share the same copies.
- `scripts/e2e/with-ports.ts` — A small CLI wrapper that runs a command after substituting the e2e port placeholders `{E2E_APP_PORT}` and `{E2E_BACKEND_PORT}` in its arguments. It exists because `npm run` doesn't read `.env` and a `package.json` script can't express a default value. Scripts such as `start-server-and-test` URLs and `vite preview --port` can therefore name a port with a placeholder, and this wrapper fills in the number. The source file's `@see` tag points to an "e2e-ports" section in a run-locally build doc.
- `scripts/e2e/write-spec-seconds.ts` — A CLI script (run via `npm run e2e:spec-seconds -- --mode <jwt|cookie> [<durations.jsonl>]`) that refreshes one session mode's table in the spec-seconds JSON file (`SPEC_SECONDS_FILE`) from an E2E durations report. It records the median seconds per functional spec so the committed weights stay current. The default report is `reports/e2e/durations.jsonl`, or the nightly's `e2e-durations-*-<mode>` artifacts concatenated into one file.

---
[[target-repo_INDEX|← target-repo index]]
