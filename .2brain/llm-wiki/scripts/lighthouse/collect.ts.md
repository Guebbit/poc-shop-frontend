---
source: scripts/lighthouse/collect.ts
source_sha256: 69e52f57a5768baac03b7039560b5eb1427ef14bbd89f3ee4a7b6ab39af59998
context_sha256: f19ca19966e3e2a7178bfed9e385e47931eb86a4b5cd4517b2b7643bacda3b14
generated_at: 2026-12-14T09:43:55.070970+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/collect.ts

## Purpose
The I/O half of the Lighthouse runner. For each audit case it opens an isolated browser context, optionally signs in as a seeded persona through the real login form, runs the case's `prepare` step, then runs Lighthouse several times against the resolved route and returns the reports. Isolating each case in its own context keeps cookies from leaking between cases.

## Key elements
- `MeasuredRun` (interface): one measured run, with `report` (the narrowed `Report` that `evaluate` reads), `lhr` (the full Lighthouse `Result`, written as `run-<n>.json`) and `html` (the HTML report).
- `collectCase(audit, scenario, browser, runs)` (exported): creates a browser context and a page, calls `measureCase`, and always closes the context afterwards. Returns `Promise<MeasuredRun[]>`.
- `measureCase`: looks up the persona's account in `scenario.accounts` and throws if the backend seeded none. It then signs in, calls `audit.prepare?.(page, { origin, subjects })`, and runs `measureOnce` `runs` times in sequence.
- `signIn`: goes to `/en/login`, fills the email and password fields, and submits with `form.requestSubmit()`. For accounts with a `totpSecret` it then calls `answerChallenge`. It waits until the path has left `/login`, and wraps any failure in an error that names the account.
- `answerChallenge`: waits for `#two-factor-challenge-page`, types a TOTP code from `loginTotpCodeFor(secret, backendOrigin())`, and clicks submit.
- `measureOnce`: calls `lighthouse(url, lighthouseFlags(port), undefined, page)` on the already signed-in page. It throws if Lighthouse returns nothing, and takes the first HTML report if `report` is an array.
- `toReport`: narrows an LHR to `finalDisplayedUrl`, `runtimeError`, per-audit data, per-category scores and `auditRefs`, and `environment.benchmarkIndex`.
- `sequentially`: runs an async step N times one after another.

## Relationships
- `tests/support/lighthouse/case.ts`: provides `LighthouseCase` (`persona`, `route`, `prepare`, `name`).
- `tests/support/scenario-description.ts`: provides `ScenarioDescription` (`accounts`, `subjects`), which describes what the backend seeded.
- `scripts/lighthouse/chrome.ts`: provides the `AuditBrowser` type for the launched Chrome that `collectCase` receives; this file uses it to create browser contexts and to get the port passed to Lighthouse.
- `scripts/lighthouse/route.ts`: `resolveRoute` turns a case's route and the scenario's subjects into a path.
- `scripts/lighthouse/settings.ts`: `lighthouseFlags(port)` supplies the Lighthouse flags.
- `scripts/lighthouse/evaluate.ts`: defines the `Report` type that `toReport` produces.
- `scripts/e2e/ports.ts`: `appOrigin()` and `backendOrigin()` give the frontend and backend origins.
- `scripts/e2e/totp.ts`: `loginTotpCodeFor` generates the two-factor code.
- `scripts/lighthouse/run.ts` and `src/infrastructure/utils/logger.ts` are graph neighbors, but this file does not import either.

## Notes
- Lighthouse runs must never overlap, hence `sequentially`.
- Lighthouse 13 keeps cookies and storage across runs but clears the HTTP cache, so each run measures a cold-cache load as a signed-in visitor.
- With no config passed, Lighthouse uses its default (mobile) setup with the flags layered on top.
- `toReport` casts `audit.details`. This is safe because only `network-requests` rows are read, and those carry a `url`.
- `signIn` and `answerChallenge` mirror the Cypress support helpers `submitLoginForm` and `answerChallengePage`.
- The login path is hard-coded to `/en/login`.
