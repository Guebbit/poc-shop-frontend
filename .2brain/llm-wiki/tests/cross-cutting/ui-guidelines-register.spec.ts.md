---
source: tests/cross-cutting/ui-guidelines-register.spec.ts
source_sha256: ea070296e63b5534c008cba415db9e7d174433d4e89dfff2cefb65adac80e612
context_sha256: ab23b8067ae68d6adb07a10874d58d02b31591ad6fccc2131d5b4d78ed123f08
<<<<<<< HEAD
generated_at: 2026-12-14T13:41:20.259951+00:00
=======
generated_at: 2026-12-19T06:28:16.714586+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/ui-guidelines-register.spec.ts

## Purpose
<<<<<<< HEAD
A Vitest spec that keeps the UI-guidelines register (`scripts/audit/ui-guidelines/register.yaml`) from rotting. It checks that every row points at something that exists: a configured ESLint rule, an existing vitest or Cypress file, or a real audit item. It also checks that every triaged line of Vercel's web interface guidelines has a row.

## Key elements
- `WIG_LINES`: hardcoded list of the Vercel guideline line numbers the register triages (as a row or an excluded row). Add a line here when the register triages a new one.
- `rawRegister` / `register`: the YAML is read with `yaml`, then validated with `registerSchema`.
- `skillText`: contents of the ui-guidelines audit's skill file, read from the same directory as the register.
- `linesOf(source)`: expands a `wig:N` or `wig:N-M` source into line numbers. Any other source, such as `wcag:2.4.11`, gives `[]`.
- `rowsOf(check)`: filters register rows by their `check` kind.
- `configuredRules()`: uses `ESLint.calculateConfigForFile` on a probe `.vue` file (`src/modules/products/views/ProductEdit.vue`). It returns the rule ids that are not `off` or severity `0`.
- `auditItemExists(where)`: resolves an `audit:item` reference in one of three ways:
  - For `ui-guidelines`, it matches `**<item>` in the skill file text.
  - For `lighthouse` and `compliance-frontend` (`EXTERNAL_AUDITS`), it checks that `scripts/lighthouse` exists. `compliance-frontend` maps to `undefined`, meaning the paired backend holds it, so it always passes.
  - For any other audit, it checks that the skill file at `scripts/audit/<audit>/` exists and contains the item text.
- Test groups:
  - **The rows name real things:**
    - The register must have more than 100 rows, and every `CHECKS` kind must have at least one.
    - `eslint` rows must name configured rules.
    - `vitest` and `cypress` rows must name files that exist.
    - `audit` rows must name items that exist.
    - `excluded` rows must have a `where` reason of at least 20 characters.
  - **Every Vercel line has a row:** every `WIG_LINES` entry is covered, and no row references a line outside `WIG_LINES`, so a typo in a source fails.
  - **The checks bite:** self-tests of the checkers. The ESLint rule `local/field-autofill` must be configured, and a renamed variant must not be. `ui-guidelines:G1` must exist, while `G99` and `design-manual:D99` must not. A `wig:126-127` source must expand to two lines.

## Relationships
- Reads `scripts/audit/ui-guidelines/register.yaml`, the register under test.
- Imports `CHECKS`, `registerSchema` and the `RegisterRow` type from `tests/cross-cutting/ui-guidelines-register.schema.ts`. The schema validates the YAML's shape, and the spec checks the references.
- Depends on the repo's ESLint config being resolvable, since it calls `new ESLint().calculateConfigForFile`.

## Notes
- Paths resolve from `process.cwd()`, so tests must be run from the repo root.
- The `eslint` check only covers rules enabled for `.vue` files under `src/`, and it uses the one probe file. That file must exist for the config lookup.
- Failures list `id: where` pairs, because each test asserts that a "missing" or "stray" array equals `[]`.
=======
A Vitest spec that keeps the UI-guidelines register (`scripts/audit/ui-guidelines/register.yaml`) from rotting. Every row must name something that exists: a configured ESLint rule, an existing spec or Cypress file, or a real audit item. Every triaged line of Vercel's web-interface guidelines must also be covered by a row.

## Key elements
- `ROOT`: `process.cwd()`. Tests are expected to run from the repo root.
- `PROBE_FILE`: `src/modules/notes/views/NoteEdit.vue`. ESLint resolves the active rules for this file.
- `OWN_AUDIT`: `'ui-guidelines'`.
- `EXTERNAL_AUDITS`: audits that live outside `scripts/audit/`. `lighthouse` maps to the directory `scripts/lighthouse`. `compliance-frontend` maps to `undefined`, meaning the paired backend holds it and nothing is checked here.
- `WIG_LINES`: the hard-coded list of line numbers of Vercel's guidelines file that the register triages. Headings and prose lines are left out. Add a line here when the register triages a new one.
- `rawRegister` / `register`: the YAML is parsed, then validated with `registerSchema`.
- `skillText`: the contents of the ui-guidelines audit's `SKILL.md`.
- `linesOf(source)`: expands a `wig:N` or `wig:N-M` source into line numbers. Any other source, such as `wcag:2.4.11`, gives `[]`.
- `rowsOf(check)`: filters register rows by check kind.
- `configuredRules()`: uses `ESLint.calculateConfigForFile` on the probe file. It returns the ids of rules whose severity is not `0` or `'off'`.
- `auditItemExists(where)`: resolves an `audit:item` reference in one of three ways.
  - For `ui-guidelines`, it matches `**<item>` (word boundary) in its `SKILL.md`.
  - For an external audit, it checks that the mapped directory exists, or passes when the mapping is `undefined`.
  - For any other audit, it checks that that audit's `SKILL.md` exists under `scripts/audit/` and contains the item text.
- Test groups:
  - **Rows name real things**
    - The register has more than 100 rows, and every check kind in `CHECKS` has at least one row.
    - `eslint` rows name configured rules.
    - `vitest` and `cypress` rows name files that exist.
    - `audit` rows name items that exist.
    - `excluded` rows have a reason of at least 20 characters.
  - **Every Vercel line has a row**
    - Every `WIG_LINES` entry is covered by some row.
    - No row's source references a line outside `WIG_LINES`, so a typo fails.
  - **The checks bite**
    - `local/field-autofill` is configured and a renamed variant is not.
    - `ui-guidelines:G1` exists, while `ui-guidelines:G99` and `design-manual:D99` do not.
    - `linesOf` expands ranges correctly.

## Relationships
- Reads `scripts/audit/ui-guidelines/register.yaml`, the register under test.
- Imports `CHECKS`, `registerSchema`, and the `RegisterRow` type from `tests/cross-cutting/ui-guidelines-register.schema.ts`. It uses them to validate the parsed YAML and to enumerate check kinds.
- Also queries the project's ESLint config, reads audit skill documents, and checks that referenced spec and Cypress files exist.

## Notes
- The "checks bite" tests depend on the `local/field-autofill` rule and the `G1` item existing, so a legitimate rename in the lint config or in the audit's skill document fails them too.
- Failures report `id: where` lists, because each assertion compares a list of offenders to `[]`.
>>>>>>> core
