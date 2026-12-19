---
source: scripts/lighthouse/collect.ts
source_sha256: 9dbf4cd9529cd327fdb1cd43017294c6d086336cee6a7eb18eb42fd11b1e573a
context_sha256: f19ca19966e3e2a7178bfed9e385e47931eb86a4b5cd4517b2b7643bacda3b14
generated_at: 2026-12-19T10:53:37.411490+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/collect.ts

## Purpose
The I/O half of the Lighthouse runner. For each audit case, it drives Chrome through sign-in and page preparation, then measures the target route with Lighthouse several times and returns the reports. Each case runs in its own browser context, so cookies from a signed-in case never leak into the next one.

## Key elements
- **`MeasuredRun`** (exported interface): one measured run, made of `report` (the narrowed `Report` that `evaluate` reads), `lhr` (the full Lighthouse result, written as `run-<n>.json`), and `html` (the HTML report).
- **`collectCase(audit, scenario, browser, runs)`** (the only exported function): creates a fresh browser context and page, calls `measureCase`, and always closes the context in `finally`.
- **`measureCase`** (internal):
  - Looks up the case's `persona` in `scenario.accounts` and throws if the backend seeded no such account.
  - Signs in if there is an account, then runs the optional `audit.prepare(page, { origin, subjects })`.
  - Measures `runs` times sequentially, using the URL `appOrigin()` + `resolveRoute(audit.route, scenario.subjects)`.
- **`signIn`** (internal): opens `/en/login`, types the email and password, and submits the form with `requestSubmit()`. If the account has a `totpSecret`, it then answers the two-factor challenge. It waits until the path no longer contains `/login`. Failures are rethrown with the account email in the message and the original error as `cause`.
- **`answerChallenge`** (internal): waits for `#two-factor-challenge-page`, gets a code from `loginTotpCodeFor(secret, backendOrigin())`, types it, and submits the form.
- **`measureOnce`** (internal): calls `lighthouse(url, lighthouseFlags(port), undefined, page)` on the already signed-in page. It throws if Lighthouse returns nothing, and takes the first HTML report if `report` is an array.
- **`toReport`** (internal): trims the Lighthouse result to the `Report` shape. It keeps the final URL, the runtime error, each audit's score, display mode, numeric value and details, each category's score and audit refs, and `benchmarkIndex`.
- **`sequentially`** (internal): runs an async step N times in order.

## Relationships
- Takes `LighthouseCase` from `tests/support/lighthouse/case` and `ScenarioDescription` from `tests/support/scenario-description`. These supply `persona`, `route`, `prepare`, `accounts` and `subjects`.
- Takes `AuditBrowser` (the `browser` and `port` fields) from `./chrome`.
- Produces `Report` objects in the shape defined by `./evaluate`.
- Uses `resolveRoute` from `./route` and `lighthouseFlags` from `./settings`.
- Uses `appOrigin` and `backendOrigin` from `scripts/e2e/ports` and `loginTotpCodeFor` from `scripts/e2e/totp` for staff two-factor sign-in.
- The code does not import `run.ts`, which is the likely caller of `collectCase`, or `src/infrastructure/utils/logger.ts`.

## Notes
- Lighthouse 13 keeps cookies and storage across runs but clears the HTTP cache. Each run is therefore the cold-cache load of a signed-in visitor.
- Runs must never overlap, so they are sequential.
- Sign-in submits forms with `requestSubmit()` instead of clicking. The comment says a coordinate click can land on the analytics consent banner at the headless 800x600 viewport.
- The sign-in flow mirrors the Cypress support helpers (`submitLoginForm`, `answerChallengePage`).
- `toReport` casts `details` on the assumption that only `network-requests` rows are read, and these carry a `url`.
- With no config passed, Lighthouse uses its default mobile settings, with the flags layered on top.
