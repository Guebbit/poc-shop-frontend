---
source: scripts/lighthouse/collect.ts
source_sha256: 9dbf4cd9529cd327fdb1cd43017294c6d086336cee6a7eb18eb42fd11b1e573a
context_sha256: f19ca19966e3e2a7178bfed9e385e47931eb86a4b5cd4517b2b7643bacda3b14
<<<<<<< HEAD
generated_at: 2026-12-14T09:43:55.070970+00:00
=======
generated_at: 2026-12-19T06:03:47.922170+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/collect.ts

## Purpose
<<<<<<< HEAD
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
=======
The I/O half of the Lighthouse runner. It drives Chrome through each audit case, optionally signs in as a seeded persona, runs the case's `prepare` step, and measures the route with Lighthouse several times. It returns the reports for other modules to judge and write out.

## Key elements
- **`MeasuredRun`** (exported interface): one measured run. It holds `report` (the narrowed `Report` that `evaluate` reads), `lhr` (the full Lighthouse result, written as `run-<n>.json`) and `html` (the HTML report).
- **`collectCase(audit, scenario, browser, runs)`** (exported): the only entry point. It creates a new browser context, opens a page, calls `measureCase`, and always closes the context afterwards.
- **`measureCase`** (internal): looks up the case's `persona` in `scenario.accounts` and throws if the backend didn't seed it. It then signs in if there is an account, calls `audit.prepare?.(page, { origin, subjects })`, and runs `measureOnce` `runs` times.
- **`signIn`** (internal): opens `/en/login`, fills the email and password fields, and submits the form with `requestSubmit()`. If the account has a `totpSecret`, it also calls `answerChallenge`. It then waits until the path no longer contains `/login`. Failures are rethrown with the account email and the original error as `cause`.
- **`answerChallenge`** (internal): waits for `#two-factor-challenge-page`, types a code from `loginTotpCodeFor(secret, backendOrigin())`, and submits the challenge form.
- **`measureOnce`** (internal): calls `lighthouse(url, lighthouseFlags(port), undefined, page)` on the already signed-in page. It throws if Lighthouse returns nothing, and takes the first HTML report if `report` is an array.
- **`toReport`** (internal): reduces a Lighthouse result to `finalDisplayedUrl`, `runtimeError`, per-audit data (score, display mode, numeric value, `details`), per-category scores and `auditRefs`, and `environment.benchmarkIndex`.
- **`sequentially`** (internal): runs an async step N times in order.

## Relationships
- **`scripts/lighthouse/chrome.ts`**: supplies the `AuditBrowser` type, which `collectCase` takes as its `browser` argument.
- **`scripts/lighthouse/evaluate.ts`**: defines the `Report` type that `toReport` produces.
- **`scripts/lighthouse/route.ts`**: `resolveRoute` builds the URL path to measure.
- **`scripts/lighthouse/settings.ts`**: `lighthouseFlags(port)` provides the Lighthouse flags.
- **`scripts/lighthouse/run.ts`**: the runner that consumes `collectCase` and `MeasuredRun`. It isn't imported here.
- **`scripts/e2e/ports.ts`**: `appOrigin()` and `backendOrigin()` give the app URL and the backend origin used for the TOTP code.
- **`scripts/e2e/totp.ts`**: `loginTotpCodeFor` generates the two-factor code.
- **`tests/support/lighthouse/case.ts`**: defines the `LighthouseCase` type (`name`, `persona`, `route`, `prepare`).
- **`tests/support/scenario-description.ts`**: defines the `ScenarioDescription` type (`accounts`, `subjects`).
- **`src/infrastructure/utils/logger.ts`**: not used in this file.

## Notes
- Each case gets its own browser context, so cookies from a signed-in case don't leak into the next one.
- Lighthouse 13 keeps cookies and storage across runs but clears the HTTP cache. Every run is therefore a cold-cache load by a signed-in visitor.
- Runs are sequential on purpose, because Lighthouse runs must never overlap.
- Forms are submitted with `requestSubmit()` rather than a click. A coordinate click can land on the analytics consent banner, which covers the button at the headless 800x600 viewport.
- The login and challenge flows mirror `submitLoginForm` and `answerChallengePage` in the Cypress support code.
- A refused two-factor code shows up as a timeout in the wait for the page to leave `/login`, because the challenge page also lives under that path.
- `toReport` casts `audit.details` on the assumption that only `network-requests` rows are read, and those rows carry a `url`.
- No config is passed to Lighthouse, so it uses its default mobile config with the flags layered on top.
>>>>>>> core
