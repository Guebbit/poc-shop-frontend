---
source: scripts/eslint/theme-token.ts
source_sha256: 6057b60833e6f48286aebad1d1e936ff021b2622e6401a3963d8593b75b5fb6f
context_sha256: e7cb18bf4e078d4faf72520fcab79595fbf5a327608680c25eaa64d7d4ef2c85
generated_at: 2026-12-14T09:42:13.752779+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/theme-token.ts

## Purpose
Defines the `local/theme-token` ESLint rule: every colour in source must be a named theme colour, or it is a finding. It works on the AST, so it reports at the exact line, shows up in the editor, and never mistakes a comment for a string. The allowed names come from `scripts/design-policy.ts`, which derives them from the theme the app runs on. The only permitted home for colour literals is `src/ui/vuetify/theme.ts`.

## Key elements
- `themeToken`: the exported rule, built with `ESLintUtils.RuleCreator`. It is named `theme-token`, takes no options, and has its docs URL at `docs/build/design-lint.md#<name>`.
- Message ids:
  - `colorLiteral`: a hex, `rgb(`/`hsl(`/`lab(`… with no `var(`, or a CSS colour name, found in a string, a template-literal quasi or a static attribute.
  - `unknownThemeVariable`: a `--v-theme-<name>` whose name the theme does not define.
  - `unknownThemeColor`: a colour prop on a `v-*` component whose value is not a theme colour.
- `THEME_VARIABLE`: the regex `/--v-theme-([\da-z-]*)/g`, used to extract variable names.
- `choiceLiterals(node)`: collects the string literals a colour-prop expression can directly evaluate to. It follows conditional branches and both sides of `??`, `||` and `&&`. It does not walk call arguments.
- `attributeName(attribute)`: returns the prop name for both `color=` and `:color=` (`v-bind` with an argument). Other directives give `undefined`.
- `create` internals:
  - `checkText`: reports colour literals and unknown theme variables in one piece of text.
  - `scriptVisitor`: handles `Literal` and `TemplateElement` nodes.
  - `checkColorProp`: validates colour props against the theme colour names.
  - `templateVisitor`: extends `scriptVisitor` with a `VAttribute` handler.
- Local types `Options`, `MessageIds`, `TemplateNode` and `TemplateAttribute` model the rule and the `vue-eslint-parser` attribute shape.

## Relationships
- Imports `DESIGN_POLICY` (its `colorProps` list), `isColorLiteral` and `themeColorNames` from `scripts/design-policy.ts`. That file is the source of truth for what counts as a colour literal and which colour names are valid.
- `scripts/eslint/index.ts` is its neighbor in the ESLint scripts directory. This page does not show how it registers the rule.
- `tests/unit/scripts/eslint/theme-token.spec.ts` is the unit test for this rule.

## Notes
- Vue support is optional. If `parserServices.defineTemplateBodyVisitor` exists, the rule returns it applied to the template and script visitors. Otherwise it returns only the script visitor, so `.vue` template checks need `vue-eslint-parser`.
- A template-literal quasi followed by an expression is "open-ended". A `--v-theme-` name that runs to the end of such a quasi is skipped, because the expression may complete it. Empty names are also skipped.
- `unknownThemeColor` applies only to attributes on elements whose name starts with `v-`. The attribute name must be in `DESIGN_POLICY.colorProps`.
- Empty choices, valid theme colour names and values that are themselves colour literals are skipped by `unknownThemeColor`. A literal is left to the `colorLiteral` check, which also runs on static attribute values.
- Generated variants such as `primary-darken-1` are mentioned in the message text. Whether they are accepted depends on `themeColorNames()` in `design-policy.ts`.
- `colorLiteral` and `unknownThemeVariable` are reported at the node's location. `unknownThemeColor` is reported at the whole attribute.
