---
source: tests/unit/scripts/contracts/permission-vocabulary-render.spec.ts
source_sha256: 54027daa3b979492c4b0b136186c837c7840c7090b74806164c2bf326528a1d4
context_sha256: b951fd4f3523fac0b15681fbd96a36a1c2384f0ea5853a277d2913184ff65f3b
generated_at: 2026-12-14T14:57:27.046286+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/contracts/permission-vocabulary-render.spec.ts

## Purpose
Vitest unit tests for `readPermissionVocabulary` and `renderPermissionVocabulary` from `scripts/contracts/permission-vocabulary-render.ts`. They check that a YAML permission document is parsed into a normalized vocabulary, that malformed documents are refused with specific errors, and that the rendered TypeScript output is correct and deterministic.

## Key elements
- `DOCUMENT` — a small valid fixture with actions `read`/`sweep`, scopes `tenant`/`platform`, stepUp tier `critical`, three rules, and two sets. Each refusal test breaks one thing in it.
- `mapping(key, value)` — builds a YAML mapping block whose keys are the given names. It is used for `scopes` and `stepUp`.
- `yamlOf(overrides)` — serializes `DOCUMENT` merged with `overrides` into the YAML text the reader accepts. `actions` and `rules` are written as lists, `scopes` and `stepUp` as mappings, and `sets` as a list of `name:` entries.
- `describe('readPermissionVocabulary')`:
  - Checks the full result shape: `actions`, `subjects` (first-seen order), `ruleIds` (`action:Subject`), `setNames`, `scopes`, `stepUpTiers`, and `pairs` (subject to actions).
  - Checks that a declared action no rule uses is dropped from `actions` and `pairs`.
  - A table-driven `it.each` covers these refusals:
    - empty `actions`, `scopes`, `stepUp`, `sets` or `rules`
    - a repeated action, set or rule
    - an undeclared action, scope or stepUp tier in a rule
  - Further refusals: an empty string document, a non-string in the action list (`/list of strings/`), and a rule missing `subject` (`/lacks a \`subject\`/`).
- `describe('renderPermissionVocabulary')`:
  - Checks that the output contains an `export const … = [...] as const;` and a matching `(typeof X)[number]` union type for each of these constants and types:
    - `PERMISSION_ACTIONS` / `PermissionAction`
    - `PERMISSION_SUBJECTS` / `PermissionSubject`
    - `PERMISSION_RULE_IDS` / `PermissionRuleId`
    - `PERMISSION_SET_NAMES` / `PermissionSetName`
    - `AUTHORIZATION_SCOPES` / `AuthorizationScope`
    - `STEP_UP_TIERS` / `StepUpTier`
  - Checks the pair map (`PERMISSION_PAIRS`) and the `ActionOn<S>` type.
  - Checks that rendering twice gives identical output.

## Relationships
Imports only `readPermissionVocabulary` and `renderPermissionVocabulary` from `scripts/contracts/permission-vocabulary-render.ts`, the module under test. It reads the YAML input and renders the output. The tests build their YAML in-file and do not touch real contract files.

## Notes
- Several assertions match exact output strings, including 4-space indentation and `"a",\n    "b"` row formatting. Formatting changes in the renderer will break them.
- Error messages are matched by regex, for example `/undeclared stepUp \`"lunar"\`/`. This shows the stepUp value is quoted in the message while the action and scope values are not.
- The "non-string" and "no subject" tests mutate the generated YAML with `String.replace`, so they depend on `yamlOf`'s exact layout.
