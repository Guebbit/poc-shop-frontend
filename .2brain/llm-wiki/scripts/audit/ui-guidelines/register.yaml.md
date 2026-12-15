---
source: scripts/audit/ui-guidelines/register.yaml
source_sha256: d1455d1115c4a11ab86aaac5d231da01fb51cca13b7cd0c48d9a771efb8028e1
context_sha256: b30bc17c89853745ff7e1dedcfbb05a6751bb29f55d3271d727295691721945f
generated_at: 2026-12-14T09:29:24.090247+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/ui-guidelines/register.yaml

## Purpose
A register that maps each UI-guideline rule (sourced from the "wig" numbered guidelines) to the single check that enforces it, or to the reason it is excluded. Every row is validated against the repo, so renaming a rule or deleting a spec makes the check fail. The audit reads it at its Step 0.

## Key elements
- `rows:` is the single top-level list. Each row has these fields:
  - `id`: unique row id such as `wig-16`. A suffix (`a`, `b`) marks a source rule split across several checks, e.g. `wig-19a` and `wig-19b`.
  - `source`: the originating guideline, written `wig:<n>`.
  - `rule`: a short human-readable statement of the rule.
  - `check`: one of `eslint | vitest | cypress | audit | excluded`.
  - `where`: the location of the check, which depends on `check`:
    - `eslint`: a rule id configured for `src/**/*.vue`, e.g. `vuejs-accessibility/alt-text` or `local/field-autofill`.
    - `vitest` and `cypress`: a file path, e.g. `tests/cross-cutting/css-guidelines.spec.ts` or `tests/support/e2e/a11y-sweep.ts`.
    - `audit`: `<audit>:<item>`. Examples are `ui-guidelines:G5`, `accessibility-manual:2.2.2`, `design-manual:D7` and `lighthouse:unsized-images`.
    - `excluded`: the reason the rule is not applied.
  - `card`: the decision that shaped the row. It is `plan` or a card id of `.work/features/ui-guidelines` (e.g. `Q2`, `Q4`, `Q5a`, `Q7c`).
- The rows visible here cover accessibility, focus, forms, motion, typography, layout, images, performance, URL state and gestures. They go up to about `wig-110` and beyond.

## Relationships
- `tests/cross-cutting/ui-guidelines-register.spec.ts` checks every row against the repo. It is the enforcement point named in the file header.
- `scripts/audit/ui-guidelines/SKILL.md` must contain every `ui-guidelines:<item>` referenced by an `audit` row. The audit's Step 0 reads this register.
- `tests/cross-cutting/copy-style.spec.ts` is the `where` target for the vitest rows `wig-64` (ellipsis character) and `wig-67` (loading labels).
- `scripts/audit/tier-parity/tier-parity.ts` is a neighbor in the graph. Nothing in the visible content references it directly. A sibling audit named in `where` must name the item.

## Notes
- Several rules are covered by more than one check, so they are split into `a`/`b` rows. Examples are classes versus CSS for `wig-32` and `wig-55`, and lint versus audit for `wig-45`.
- The same `where` target is reused by many rows. `css-guidelines.spec.ts`, `a11y-sweep.ts`, `layout-checks.cy.ts` and `local/field-autofill` each back several rules.
- An `audit` row pointing at `ui-guidelines:<item>` fails the register spec if that item is missing from `SKILL.md`. A sibling audit (`accessibility-manual`, `design-manual`, `lighthouse`) must name the item itself.
