---
source: scripts/eslint/submit-button.ts
source_sha256: ca90c31729120e936550088198c1814e6f8ad5d04b1ac2a442d9090e64d0cf58
context_sha256: 18f1d1f770174e0fa9547b1f075770c77a5a270b70c91c757358c63a7b6f90ed
generated_at: 2026-12-14T09:41:53.093165+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/submit-button.ts

## Purpose
Defines the custom ESLint rule `local/submit-button`, which refuses a button that is greyed out because the form is invalid. The reasoning (citing WIG:45/46, GOV.UK, Shopify Polaris) is that a disabled Save gives no reason, while a pressable Save can show every error on first press and focus the first one.

## Key elements
- `submitButton` — the exported rule, built with `ESLintUtils.RuleCreator`. Its name is `submit-button`, its type is `problem`, it takes no options, and its docs URL is `docs/understand/design-system.md#submit-button`.
- `disabledOnValidity` — the rule's only message id. It tells the author to leave the button pressable.
- `BUTTON_TAGS` — the tags checked: `v-btn` and `button`.
- `readsIsValid(node)` — recursively walks an expression AST and returns true if any `Identifier` is named `isValid`. This matches `isValid` and `form.isValid.value`. It skips the `parent`, `loc` and `range` keys (`NOT_CHILDREN`) so the walk cannot loop back up the tree.
- `create` / `checkElement` — for each button element, finds the `disabled` attribute. If it is a directive (`:disabled`) whose expression reads `isValid`, it reports at the attribute's `loc`.

## Relationships
- `./template-elements` supplies `findAttribute`, `forEachElement`, `tagOf` and the `TemplateElement` type. The rule's template traversal goes through `forEachElement(context, checkElement)`.
- `scripts/eslint/index.ts` is a graph neighbor. This file is the rule it would register.
- `tests/unit/scripts/eslint/submit-button.spec.ts` is the rule's unit test.
- `tests/cross-cutting/module-map.spec.ts` is a graph neighbor that covers the module map.

## Notes
- The rule only flags `isValid`. A button disabled by `!isDirty` or `loading` (nothing changed, or a request in flight) stays allowed.
- It does not require `:loading`, since a spinner is optional.
- Only the `:disabled` directive form is checked. A static `disabled` attribute is ignored, because the `disabled?.directive` check fails.
