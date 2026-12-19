---
source: scripts/audit/ui-guidelines/register.yaml
source_sha256: d1455d1115c4a11ab86aaac5d231da01fb51cca13b7cd0c48d9a771efb8028e1
context_sha256: dbdd18f93b2407e6871af0023ab8062bf563ed0867b797a72e0a028c3377ed94
generated_at: 2026-12-19T10:47:47.840938+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/ui-guidelines/register.yaml

## Purpose
A register of every check in the UI-guideline group. It has one row per rule, covering existing and new checks and the rules the app deliberately does not apply. Each row maps a Web Interface Guidelines (`wig:N`) rule to the mechanism that enforces it. The audit's Step 0 reads it. `tests/cross-cutting/ui-guidelines-register.spec.ts` checks every row against the repo, so a renamed rule or a deleted spec fails there.

## Key elements
Everything sits under a top-level `rows:` list. Each row has these fields:
- `id`: unique row id, such as `wig-16`. An `a` or `b` suffix (`wig-19a`, `wig-19b`) splits one source rule into several checks.
- `source`: the originating guideline, written `wig:<number>`.
- `rule`: a short human-readable statement of the rule.
- `check`: the enforcement type. It is one of `eslint`, `vitest`, `cypress`, `audit` or `excluded`.
- `where`: the location, whose meaning depends on `check`.
  - `eslint`: a rule id configured for `src/**/*.vue`. Ids include `vuejs-accessibility/*`, `local/*`, `better-tailwindcss/no-restricted-classes`, `vue/no-restricted-v-on` and `no-restricted-syntax`.
  - `vitest` and `cypress`: a file path. Examples are `tests/cross-cutting/css-guidelines.spec.ts`, `copy-style.spec.ts`, `form-idiom.spec.ts`, `list-url-state.spec.ts`, `tests/support/e2e/a11y-sweep.ts` and `tests/e2e/specs/layout-checks.cy.ts`.
  - `audit`: `<audit>:<item>`. The audit is `ui-guidelines`, `accessibility-manual` or `design-manual`. `lighthouse:unsized-images` also appears.
  - `excluded`: the reason the rule is not applied.
- `card`: the decision that shaped the row. It is `plan` or a card id such as `Q2`, `Q4`, `Q5a`, `Q5b`, `Q7a` or `Q7c`, from `.work/features/ui-guidelines`.

## Relationships
- `scripts/audit/ui-guidelines/SKILL.md` is the audit skill that owns the `ui-guidelines:G*` items (G2 to G12, G15, C5). Per the header, any `ui-guidelines` item named in `where` must exist in that SKILL.md.
- `scripts/audit/accessibility-manual/SKILL.md` is a sibling audit. Rows with `where` set to `accessibility-manual:<item>` point to it, and the header says a sibling audit must name the item.
- `scripts/audit/design-manual/SKILL.md` is a sibling audit. Rows with `where` set to `design-manual:<item>` (such as `D7` and `D9`) point to it, and the same rule applies.

## Notes
- Several rules share one enforcer. `local/field-autofill` backs wig-39, 40a, 43 and 48. `local/navigation-is-a-link` backs wig-19b and 98. `css-guidelines.spec.ts` backs many CSS rules.
- Rules that cannot be linted or tested are enforced by the audit (`check: audit`) and checked by hand against SKILL.md items. This applies to wig-34, 56 to 58, 68 and 86.
- Excluded rules use `check: excluded`, with the reason in `where`. None appear in the visible part of the file.
