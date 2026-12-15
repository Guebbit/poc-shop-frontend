---
source: scripts/eslint/field-autofill.ts
source_sha256: 97d53adef6bc107413e8d6f59ac781211cdb7df61239a78cf41c683e8fc04523
context_sha256: 1aef5fd3c871aa612d02cf34fa2189f02a7ae06a363d71e1a9c49bd96009bd1b
generated_at: 2026-12-14T09:40:47.704106+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/field-autofill.ts

## Purpose
Defines the custom ESLint rule `local/field-autofill`. It flags text fields that don't declare what they are (`autocomplete`, `name`, the matching `type`/`inputmode`/`spellcheck`), so browsers and password managers can fill them and mobile keyboards fit. It is based on Vercel Web Interface Guidelines items WIG:39, 40, 43 and 48. It offers suggestions only, never autofixes. The reason given is that `eslint --fix` in lint-staged would otherwise rewrite frozen hits in every file someone touches.

## Key elements
- `fieldAutofill`: the exported rule, built with `ESLintUtils.RuleCreator`. Docs link is `docs/understand/design-system.md#field-autofill`. It takes no options, and `meta.hasSuggestions` is true.
- `isTextField`: matches `v-text-field`, `v-autocomplete`, `v-combobox`, `v-otp-input`, and `<input>` with a text-like type (`text`, `email`, `tel`, `url`, `search`, `password`, `number`; no `type` counts as `text`). A bound `:type` makes the input be skipped.
- `isWrongValue`: true only for a static attribute value outside an allowed list. Bound values are never judged.
- `append`: builds a suggestion that inserts one attribute at `appendPoint(element)`.
- `checkField`: runs the checks and reports on `element.loc`:
  - `missingAutocomplete`: suggests `autocomplete="off"`.
  - `missingName`: no suggestion.
  - `emailType` / `telType`: the `email` / `tel` token without a matching `type`.
  - `codeInputmode`: `one-time-code` without `inputmode` `numeric` or `decimal`.
  - `spellcheck`: an `email`, `username` or `one-time-code` token without `spellcheck="false"`.

## Relationships
- Imports `appendPoint`, `findAttribute`, `forEachElement`, `spreadsAttributes`, `staticValue`, `tagOf` and the `TemplateAttribute` / `TemplateElement` types from `./template-elements`. That file handles template traversal and attribute reading. `forEachElement(context, checkField)` is the rule's returned visitor.
- `scripts/eslint/index.ts` is a graph neighbor of this file, but the file content doesn't show how the two interact.
- `tests/unit/scripts/eslint/field-autofill.spec.ts` is the rule's unit test.

## Notes
- An element with `v-bind="props"` (detected by `spreadsAttributes`) skips the `missingAutocomplete`, `missingName`, `codeInputmode` and `spellcheck` checks. The `emailType` and `telType` checks don't test for spreads.
- A bound `:type` skips the type checks. A bound `:inputmode` or `:spellcheck` is not judged.
- A suggestion is offered only when the attribute is missing. If a wrong value is present, the report has no suggestion, because appending would duplicate the attribute.
- `autocomplete` tokens are split on whitespace. `autocomplete="off"` satisfies the presence check.
