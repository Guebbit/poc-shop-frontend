---
source: scripts/eslint/no-number-input.ts
source_sha256: aaba56be1f922273bfca4b6bebba30d2ba89064a66acf57bb41a12b9dce52f3d
context_sha256: 23a5f16de760f8009a1baec5ef39b91e7478d882b1f86a9ebb2d0a419eb43be0
generated_at: 2026-12-14T09:41:36.816460+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/no-number-input.ts

## Purpose
Defines the custom ESLint rule `local/no-number-input`, which refuses `type="number"` on inputs. Per the GOV.UK Design System guidance (also WIG:40), `type="number"` scrolls its value on a mouse wheel, accepts `e`, and is announced poorly. A text field with `inputmode="numeric"` avoids these problems. The rule offers suggestions only and never an autofix.

## Key elements
- `noNumberInput`: the exported rule, built with `ESLintUtils.RuleCreator`. Its docs URL is `docs/build/design-lint.md#<name>`. The rule name is `no-number-input`, its type is `problem`, and it takes no options.
- `TYPED_TAGS`: the tags checked, `input` and `v-text-field`.
- `checkElement` (inside `create`): skips elements whose tag is not in `TYPED_TAGS`. It then finds the `type` attribute and reports only when its static value is `number`. The report is placed on the attribute's location.
- Message ids:
  - `numberInput`: the error message.
  - `useNumericText`: the suggestion label.
- Suggestion fix: replaces the `type` attribute with `type="text" inputmode="numeric"`. If an `inputmode` attribute already exists, it replaces it with only `type="text"`.

## Relationships
- `./template-elements`: supplies the helpers `findAttribute`, `forEachElement`, `staticValue`, `tagOf` and the `TemplateElement` type. `create` returns `forEachElement(context, checkElement)`, so this module handles the template traversal.
- `scripts/eslint/index.ts`: a graph neighbor of this file. The file itself does not show how the two are connected.
- `tests/unit/scripts/eslint/no-number-input.spec.ts`: the unit test for this rule.

## Notes
- `v-number-input` is deliberately not checked. Vuetify renders it as a text field with `inputmode="decimal"`, not `type="number"`.
- Only static `type` values are matched. The rule relies on `staticValue`, so dynamic bindings are not flagged unless that helper resolves them to `number`.
- The suggestion keeps an existing `inputmode` as-is, even if its value is not `numeric`.
