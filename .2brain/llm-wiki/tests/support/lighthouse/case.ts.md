---
source: tests/support/lighthouse/case.ts
source_sha256: 858e6185b91aa6fc9740390b7d4d59bed0f428af75b65203fc7c2a407fba9b39
context_sha256: ed1f005a56c80e8484b140c2ea80dc245686dae1ce6a03f3638dfb26a0c03339
generated_at: 2026-12-19T12:11:34.703346+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/lighthouse/case.ts

## Purpose
Defines the type shape of one Lighthouse audit case: which route to load, who views it, and which audit failures are accepted. It holds types only, with no runtime logic. Cases are kept next to their module (`src/modules/<name>/tests/lighthouse.ts`), so deleting a module removes its cases too. Cases that belong to no module go in `tests/lighthouse/site.ts`.

## Key elements
- `PrepareContext`: the argument passed to a case's `prepare` hook.
  - `origin`: the app origin where the audit build is served.
  - `subjects`: a map from guarantee name to row id, taken from the backend's `/__test/scenario`.
- `LighthouseCase`: one page the audit loads.
  - `name`: `<module>/<name>`, used as the id in reports and in the baseline.
  - `route`: the app path. `{subject:product.rich}` is replaced by that row's id from `/__test/scenario`.
  - `persona?`: an `E2ERole` of a seeded account to sign in as through the real form first. The case runs as a guest when it is absent.
  - `prepare?`: an async `(page, context)` hook that drives the page like a person before the runs, for example to add to cart. It runs once per case.
  - `seo?`: opt-in flag to assert the SEO audits too. It is opt-in so a private page is never SEO-audited by accident.
  - `exceptions?`: a map of audit id to the reason it fails and is accepted. A stale exception, one whose audit passed in every run, fails the audit run itself.
- `CaseRules`: `Pick<LighthouseCase, 'name' | 'seo' | 'exceptions'>`. These are the fields the evaluation reads: what to assert, not how to reach the page.

## Relationships
- `src/modules/cart/tests/lighthouse.ts`, `src/modules/notes/tests/lighthouse.ts`, `src/modules/orders/tests/lighthouse.ts`, `src/modules/products/tests/lighthouse.ts` and `tests/lighthouse/site.ts` define cases of this shape.
- `scripts/lighthouse/run.ts`, `scripts/lighthouse/collect.ts` and `scripts/lighthouse/evaluate.ts` consume these types. By design, evaluation reads only the `CaseRules` subset (name, seo, exceptions). The `route`, `persona` and `prepare` fields are about reaching the page.
- `tests/support/scenario-description.ts` supplies the `E2ERole` type used by `persona`.

## Notes
- Signed-in pages and the cart are never crawled, so leave `seo` off for them.
