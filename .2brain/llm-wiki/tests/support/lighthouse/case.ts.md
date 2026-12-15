---
source: tests/support/lighthouse/case.ts
generated_at: 2026-12-14T14:30:57.049253+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/lighthouse/case.ts

## Purpose
Defines the type shape of one Lighthouse audit case: a route, who views it, and which audit failures are known and accepted. Cases live alongside their module (`src/modules/<name>/tests/lighthouse.ts`) so removing a module removes its cases; `tests/lighthouse/site.ts` holds cases that belong to no module. The file contains only types, with no runtime code.

## Key elements
- `PrepareContext` — what a case's `prepare` receives:
  - `origin`: the app origin (from `appOrigin()` in `scripts/e2e/ports.ts`) where the audit build is served.
  - `subjects`: guarantee name → row id, from the backend's `/__test/scenario`.
- `LighthouseCase` — one page the audit loads:
  - `name`: `<module>/<name>`, the id used in reports and the baseline.
  - `route`: the app path. `{subject:product.rich}` is replaced by that row's id from `/__test/scenario`.
  - `persona?`: an `E2ERole` to sign in as through the real form first. A guest when absent.
  - `prepare?`: drives the page like a person before the runs (e.g. add to cart). Runs once per case.
  - `seo?`: opt-in to asserting the SEO audits, so private pages (signed-in pages, the cart) are not SEO-audited by accident.
  - `exceptions?`: audit id → reason it fails and is accepted. A stale exception, one whose audit passed in every run, fails the audit run itself.
- `CaseRules` — `Pick` of `name`, `seo` and `exceptions`: the fields the evaluation reads (what to assert, not how to reach the page).

## Relationships
- `src/modules/{cart,notes,orders,products}/tests/lighthouse.ts` and `tests/lighthouse/site.ts` declare the cases using these types.
- `scripts/lighthouse/collect.ts`, `evaluate.ts` and `run.ts` consume them. By the type's own docs, evaluation reads the `CaseRules` fields, and `prepare` receives a `PrepareContext`.
- `tests/support/scenario-description.ts` supplies `E2ERole`, used for `persona`.
- Types from `puppeteer-core` (`Page`) are used in `prepare`.

## Notes
- Instructions for adding a case: `docs/understand/tours.md`.
- Both imports are type-only.
