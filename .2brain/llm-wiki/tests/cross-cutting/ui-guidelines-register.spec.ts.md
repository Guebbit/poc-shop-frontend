---
source: tests/cross-cutting/ui-guidelines-register.spec.ts
source_sha256: ea070296e63b5534c008cba415db9e7d174433d4e89dfff2cefb65adac80e612
context_sha256: ab23b8067ae68d6adb07a10874d58d02b31591ad6fccc2131d5b4d78ed123f08
generated_at: 2026-12-14T13:41:20.259951+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/ui-guidelines-register.spec.ts

## Purpose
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
