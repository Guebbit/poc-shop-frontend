---
source: scripts/contracts/permission-vocabulary-render.ts
source_sha256: e6a1e258de9897feb10169ccf91385a6baad3b95e3019de83c7107f8a9ccdf48
context_sha256: d7d4bfe89c4397cbb09c560ba4e479bc670fb0fea53844995a69cfb0415436de
generated_at: 2026-12-14T09:31:36.149257+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/permission-vocabulary-render.ts

## Purpose
The pure half of the permission-vocabulary generator. It parses the shared authorization YAML document (`contracts/authorization-keys.generated.yaml`), validates it, extracts the closed lists of actions, subjects, rule ids, sets, scopes and step-up tiers, and renders them as TypeScript source. It does no filesystem access, so tests can exercise it directly. It is a shared script, kept identical by hand in both repos of the pair, and is deliberately not in `SHARED_FILES`.

## Key elements
- `PermissionVocabulary` (interface): the extracted lists, all in declared order.
  - `actions`
  - `subjects`: distinct, in first-seen order.
  - `ruleIds`: `<action>:<subject>`.
  - `setNames`
  - `scopes`
  - `stepUpTiers`
  - `pairs`: a subject-to-actions map.
- `readPermissionVocabulary(yamlText)`: parses the YAML with `yaml` and validates it. It then builds the `PermissionVocabulary`.
  - Throws if a list or map is missing or empty.
  - Throws if `actions` or set names repeat, or if a rule id repeats.
  - Throws if a rule uses an undeclared action, scope or `stepUp` tier.
  - Throws if a rule has no string `scope`.
- `renderPermissionVocabulary(vocabulary)`: returns the full text of the generated module, containing:
  - `PERMISSION_ACTIONS`
  - `PERMISSION_SUBJECTS`
  - `PERMISSION_RULE_IDS`
  - `PERMISSION_SET_NAMES`
  - `AUTHORIZATION_SCOPES`
  - `STEP_UP_TIERS`
  - `PERMISSION_PAIRS`
  - a union type for each list
  - the `ActionOn<S>` helper type
- Internal helpers:
  - `stringList`: reads a non-empty list of strings.
  - `mappingKeys`: reads a mapping's keys.
  - `fieldOfEach`: reads one field from each entry of a list.
  - `assertUnique`: rejects repeats.
  - `renderList`: emits one `as const` array plus its union type.

## Relationships
- `scripts/contracts/generate-permission-vocabulary.ts` is the filesystem-facing half. From its pairing with this file's "pure half" description, it supplies the YAML text and writes the rendered output. The file shown here does not import it.
- `tests/unit/scripts/contracts/permission-vocabulary-render.spec.ts` unit-tests these functions. The no-filesystem design exists to make that possible.

## Notes
- The returned `actions` list is filtered to actions that at least one rule carries. A declared action that no rule uses is dropped from `actions`, `subjects` and `pairs` together.
- Output order is the declared order in the YAML. Subjects are ordered by first appearance in the rules.
- The generated file's header says `DO NOT EDIT`. It names two regenerate commands: `npm run gen:permission-vocabulary` and `npm run regenerate`.
- Rules are matched to their `action` and `subject` fields by index, so all three lists must stay aligned. `fieldOfEach` enforces this by throwing when a rule lacks a string field.
