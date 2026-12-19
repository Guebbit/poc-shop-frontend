---
source: tests/cross-cutting/ui-guidelines-register.spec.ts
source_sha256: ea070296e63b5534c008cba415db9e7d174433d4e89dfff2cefb65adac80e612
context_sha256: 4f5abb157c60291212e946ef82b16d9f32658e0c07da6eb5115afb371ee886c4
generated_at: 2026-12-19T12:03:15.173605+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/ui-guidelines-register.spec.ts

## Purpose
A Vitest spec that keeps the UI-guidelines register (`scripts/audit/ui-guidelines/register.yaml`) from rotting. Every row must name something that exists: a configured ESLint rule, an existing Vitest or Cypress file, or a real audit item. Every triaged line of Vercel's web interface guidelines must also be covered by a row.

## Key elements
- `WIG_LINES`: the hard-coded list of Vercel guideline line numbers the register triages. Add a line here when the register triages a new one.
- `rawRegister` / `register`: the YAML read with `yaml`'s `parse`, then validated with `registerSchema`.
- `skillText`: the contents of `scripts/audit/ui-guidelines/SKILL.md`.
- `linesOf(source)`: expands a `wig:N` or `wig:N-M` source into line numbers. Any other source, such as `wcag:2.4.11`, gives `[]`.
- `rowsOf(check)`: filters register rows by their `check` kind.
- `configuredRules()`: uses `ESLint.calculateConfigForFile` on the probe file `src/modules/products/views/ProductEdit.vue`. It returns the set of rule ids whose severity is not `0` or `'off'`.
- `auditItemExists(where)`: parses an `audit:item` string. Behavior by audit:
  - `ui-guidelines`: the item must appear in `SKILL.md` as `**<item>`.
  - `lighthouse` or `compliance-frontend` (the `EXTERNAL_AUDITS` map): the audit is external. `lighthouse` must have `scripts/lighthouse` on disk. `compliance-frontend` always passes, because the paired backend holds it.
  - Any other audit: its own `scripts/audit/<audit>/SKILL.md` must exist and contain the item text.
- Test groups:
  - **Rows name real things:**
    - The register has more than 100 rows, and every `CHECKS` kind has at least one row.
    - `eslint` rows name configured rules.
    - `vitest` and `cypress` rows point to existing files.
    - `audit` rows name existing items.
    - `excluded` rows have a `where` reason of at least 20 characters.
  - **Every Vercel line has a row:**
    - Every `WIG_LINES` entry is covered by some row.
    - No row's `wig:` source cites a line outside `WIG_LINES`, so a typo fails.
  - **The checks bite:**
    - Sanity assertions that `local/field-autofill` is configured and `local/field-autofill-renamed` is not.
    - `ui-guidelines:G1` exists, while `ui-guidelines:G99` and `design-manual:D99` do not.
    - `linesOf` expands ranges correctly.

## Relationships
- Imports `CHECKS`, `registerSchema` and the `RegisterRow` type from `tests/cross-cutting/ui-guidelines-register.schema.ts`. The schema defines the row shape and the set of check kinds. This spec parses the YAML with it and iterates `CHECKS` to require non-empty coverage.

## Notes
- Paths resolve against `process.cwd()`, so tests must run from the repo root.
- ESLint is evaluated for a single `.vue` probe file under `src/`. Rules that apply only elsewhere will not count as configured.
- The "checks bite" tests guard the checkers themselves, so a broken helper can't silently pass everything.
