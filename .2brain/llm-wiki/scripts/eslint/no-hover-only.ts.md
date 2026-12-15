---
source: scripts/eslint/no-hover-only.ts
source_sha256: 334f3441b0c766007e18617d84caaf4032365c7386cac6fa424a25495362b808
context_sha256: c983d9db7401cb12261676c290dbc9fb57450c56d52ee71ebfc180ab798c24f7
generated_at: 2026-12-14T09:41:31.142198+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/no-hover-only.ts

## Purpose
Defines the custom ESLint rule `local/no-hover-only`, which flags Vue template interactions that only work by hover or gesture. Touch devices have no hover and keyboards have no gestures, so the rule asks for a click handler or a visible control instead. Hover cues in Tailwind classes (`hover:underline`) are left to `no-restricted-classes`.

## Key elements
- `noHoverOnly`: the exported rule, built with `ESLintUtils.RuleCreator`. It has type `problem`, takes no options, and its docs URL is `docs/build/design-lint.md#<name>`.
- Message ids:
  - `hoverHandler`: `@mouseenter`, `@mouseover`, `@pointerenter` or `@pointerover` on an element with no `@click`.
  - `openOnHover`: `open-on-hover` on `v-menu` or `v-list-group` without `open-on-click`.
  - `gestureOnly`: `@contextmenu`, `@dragstart`, `@drag`, `@dragover`, `@drop`, `draggable`, or `v-touch`. The message names the offender through `{{ what }}`.
  - `hoverTitle`: a native `title` on an element whose static `class` contains `truncate`, `line-clamp-N` or `text-ellipsis`.
- `checkElement`: runs all the checks on one template element. It reports on the offending attribute's `loc`.
- Helpers:
  - `directiveName` returns `on`, `bind` or `touch`, or `undefined` for a static attribute.
  - `argumentOf` returns the event or attribute name.
  - `listensFor` checks for an `@event` handler.
  - `setsAttribute` finds an attribute that is set statically or bound, and ignores a literal `false`.
  - `staticClasses` returns the static class string.
- Constants: `HOVER_EVENTS`, `GESTURE_EVENTS`, `HOVER_MENU_TAGS` and `TRUNCATING_CLASS`.
- `TemplateAttribute` and `TemplateElement`: minimal local types for `vue-eslint-parser` nodes.

## Relationships
- `scripts/eslint/index.ts` is the neighbor that most plausibly registers this rule as `local/no-hover-only`. Its contents are not shown here.
- `tests/unit/scripts/eslint/no-hover-only.spec.ts` is the unit test for this rule.
- `tests/unit/infrastructure/observability/store-faro.spec.ts` appears in the dependency graph, but nothing in this file explains the link.

## Notes
- The rule only works with a Vue parser. If `parserServices.defineTemplateBodyVisitor` is missing, `create` returns `{}` and the rule does nothing, with no error.
- Only template elements (`VElement`) are visited. Script code is not checked.
- `hoverTitle` only sees a static `class` attribute. A bound `:class` that truncates is not detected.
- `setsAttribute` treats `draggable="false"` and `:draggable="false"` (literal `false`) as unset. Any other bound expression counts as set.
- `hoverHandler` is skipped when the element has `@click`. `gestureOnly` is reported whether or not the element has a click handler.
