---
source: tests/cross-cutting/ui-guidelines-register.schema.ts
source_sha256: b4425e537b4eed04e36b101f2995e37a4341ee23edbf708967e9dab7e070070e
context_sha256: f966eb8e612dbffd121fa565889fd3dce4cfc41c8dff1d8b174b9d122af47ee8
generated_at: 2026-12-14T13:41:02.738128+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/ui-guidelines-register.schema.ts

## Purpose
Defines the Zod schema for `scripts/audit/ui-guidelines/register.yaml`. That register has one row per UI-guideline check, or per rule the app deliberately does not apply. The schema sits next to the spec that reads it, because that spec is the register's only reader in code. The audit's Step 0 reads the YAML by path instead.

## Key elements
- `CHECKS`: a const tuple of the allowed check kinds: `eslint`, `vitest`, `cypress`, `audit`, `excluded`. `excluded` marks a rule the audit must not flag.
- `registerRowSchema`: a strict object (unknown keys are rejected) with these fields:
  - `id`: unique, kebab case, matching `/^[\d.a-z-]+$/`.
  - `source`: where the rule comes from, e.g. `wig:<line>`, `wig:<first>-<last>`, `wcag:2.4.11` or `govuk`.
  - `rule`: the rule in a few words, never a copy of the source text.
  - `check`: one of `CHECKS`.
  - `where`: its meaning depends on `check`. For `eslint` it is a rule id. For `vitest` and `cypress` it is a repo file. For `audit` it is `<audit>:<item>`. For `excluded` it is the reason the rule is not applied.
  - `card`: the decision behind the row: `plan`, a card id such as `Q4`, or `UIG-5`.
  - All string fields except `id` need at least one character.
- `registerSchema`: a strict object `{ rows: RegisterRow[] }` with at least one row. A refinement fails with "a row id is used twice" if any `id` is duplicated.
- `RegisterRow`: the TypeScript type inferred from `registerRowSchema`.

## Relationships
- `tests/cross-cutting/ui-guidelines-register.spec.ts` is the only code consumer. It uses this schema to validate the parsed register YAML.

## Notes
- The `where` field has no per-`check` validation in the schema. Its format by check kind is documented only in the comment.
- `id` uniqueness is enforced at the whole-register level (`registerSchema`), not on a single row.
