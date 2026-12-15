---
source: scripts/eslint/mobile-strategy.ts
source_sha256: 2d0993c45e00f1919d1025e53b8653cb909fdf9765798621f753302202065d84
context_sha256: cd7c7e5bd54f1ec24c525ab87667b1d34ea50623b5451d67633b458816260985
generated_at: 2026-12-14T09:41:16.330747+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/mobile-strategy.ts

## Purpose
Defines the custom ESLint rule `local/mobile-strategy`, which checks Vue templates so that components needing a phone strategy actually carry one. It reports at the element's line, so a new dialog or table fails lint where it is written. Tag names and the single allowed file come from the shared design policy rather than being hard-coded.

## Key elements
- `mobileStrategy`: the exported rule, built with `ESLintUtils.RuleCreator`. It takes no options, is `type: 'problem'`, and links its docs to `docs/build/design-lint.md#<name>`.
- Message ids:
  - `dialogNotFullscreen`: a `<v-dialog>` that does not bind `fullscreen`. The expected fix is `useFullscreenDialog()`.
  - `tableOutsideDataTable`: a Vuetify data table used anywhere except the `DataTable` wrapper, which owns `mobile-breakpoint`. The message interpolates `{{ owner }}`.
  - `scrollWithoutName`: a `<v-table>` without a named `v-focusable-scroll`, so its scroll region has no accessible name for keyboard users.
- `hasAttribute(element, name)`: true if the element sets the attribute statically (`x`) or binds it (`:x` / `v-bind:x`).
- `directiveNamed(element, name)`: finds the directive `v-<name>` on an element.
- `TemplateElement` / `TemplateAttribute`: minimal local types for the parts of the `vue-eslint-parser` AST that the rule reads.
- `create`: reads the `mobileStrategy` section of `DESIGN_POLICY`, decides whether the current file is the table owner, and runs `checkElement` on every `VElement` through `defineTemplateBodyVisitor`.

## Relationships
- `scripts/design-policy.ts`: supplies `DESIGN_POLICY`, from which the rule reads `dialogTag`, `dialogBinding`, `tableTags`, `tableOwner`, `plainTableTag` and `scrollDirective`.
- `scripts/eslint/index.ts`: the neighbor that exposes the rules. The rule's name implies it is registered as `local/mobile-strategy`, but that registration is not visible in this file.
- `tests/unit/scripts/eslint/mobile-strategy.spec.ts`: the unit tests for this rule.

## Notes
- The checks in `checkElement` are an `if / else if` chain, so each element gets at most one report.
- The owner check is `context.filename`, with backslashes normalized to `/`, ending with `policy.tableOwner`. Data tables in that file are exempt from `tableOutsideDataTable`.
- For `scrollWithoutName`, the directive must be present and have a value. A bare `v-focusable-scroll` with no value is reported.
- `fullscreen` counts as satisfied however it is written (static, or `:fullscreen` with any expression). The rule does not check that the value comes from `useFullscreenDialog()`.
- If the parser provides no `defineTemplateBodyVisitor`, for example on a non-Vue file, the rule returns an empty listener and does nothing.
