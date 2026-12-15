---
source: scripts/eslint/template-elements.ts
source_sha256: 77578cf19e1c514ef2ff74d01a37ada1d670345d6790423d69dfb17600415eaa
context_sha256: bc0c0a95489a8fd574a8167e51bd0ef65c5f1a50e5315601c431ee48f163270e
generated_at: 2026-12-14T09:42:04.526921+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/template-elements.ts

## Purpose
Shared helper module for the UI-guideline ESLint rules that inspect Vue templates. It defines TypeScript types for the parts of `vue-eslint-parser` elements and attributes that the rules read, plus small query helpers and a visitor wrapper. Each rule keeps its own checks; this file only names the parser's shapes.

## Key elements
- `ExpressionNode`, `TemplateAttribute`, `TemplateElement` — minimal interfaces for a directive expression, an attribute (static or directive), and an element with its start tag.
- `tagOf(element)` — returns the tag name in kebab case, so `VTextField` and `v-text-field` give the same result.
- `findAttribute(element, name)` — finds a static or `:bound` attribute by name. `v-on` and other directives never match.
- `findListener(element, event)` — finds an `@event` / `v-on:event` listener.
- `staticValue(attribute)` — returns the string value of a static attribute (`''` if it has no value). Returns `undefined` for a binding or a missing attribute.
- `spreadsAttributes(element)` — true if the element has an argument-less `v-bind="obj"`, which may carry any attribute.
- `appendPoint(element)` — returns the offset where a suggestion can append ` name="value"`. That is the end of the last attribute, or just after the tag name if there are none.
- `forEachElement(context, check)` — returns a rule listener that calls `check` on every template element (`VElement`) through `parserServices.defineTemplateBodyVisitor`.

`directiveName` and `argumentOf` are internal helpers and are not exported.

## Relationships
- `field-autofill`, `no-number-input`, `submit-button`, `navigation-is-a-link` and `img-dimensions` (all in `scripts/eslint/`) are the rules this module serves. They share its types and helpers.
- `tests/unit/infrastructure/observability/store-faro.spec.ts` is linked in the dependency graph, but nothing in this file shows how the two interact.

## Notes
- `forEachElement` returns an empty listener `{}` when the parser exposes no `defineTemplateBodyVisitor`, for example in a plain `.ts` file with no `<template>`. The rule then does nothing.
- `staticValue` and `findAttribute` treat a bare `:name` binding as present but dynamic, so `staticValue` returns `undefined` for it.
- `appendPoint` computes the tag-name end as `startTag.range[0] + 1 + rawName.length`, which assumes the start tag begins with a single `<` character.
