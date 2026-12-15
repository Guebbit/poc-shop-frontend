---
source: scripts/eslint/img-dimensions.ts
source_sha256: 9a3ed615b280cdd0dd9742ac482a3453d40a52a57056079c0eb50a07824ed22d
context_sha256: bec57a62c2729fae9cc96010c4c1548d3518d8c87151fbd6516acf0bf4ef5056
generated_at: 2026-12-14T09:40:52.776028+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/img-dimensions.ts

## Purpose
Defines the ESLint rule `local/img-dimensions`, which refuses images that do not reserve their box before loading, so the page does not jump (layout shift). It is based on WIG:80 from the Vercel Web Interface Guidelines.

## Key elements
- `imgDimensions`: the exported rule, built with `ESLintUtils.RuleCreator`. Its docs URL is `docs/build/design-lint.md#<name>`. The rule is named `img-dimensions`, has type `problem`, and takes no options.
- `Options` / `MessageIds`: type parameters for `RuleCreator`. The options are an empty tuple. The message ids are `'imgSize'` and `'vImgSize'`.
- `checkElement` (inside `create`): the per-element check.
  - It looks only at `<img>` and `<v-img>` tags.
  - It skips any element that spreads attributes (`spreadsAttributes`).
  - `<img>` is reported (`imgSize`) unless it has both `width` and `height`.
  - `<v-img>` is reported (`vImgSize`) unless it has both `width` and `height`, or an `aspect-ratio`.
  - Reports are anchored at `element.loc`.

## Relationships
- `./template-elements` supplies the helpers the rule uses: `findAttribute`, `forEachElement`, `spreadsAttributes`, `tagOf`, and the `TemplateElement` type. `create` returns `forEachElement(context, checkElement)`, which runs the check on each template element.
- `scripts/eslint/index.ts` is a neighbor in the dependency graph. It is presumably where the rule is registered under the `local/` namespace, but that is not visible in this file.
- `tests/unit/scripts/eslint/img-dimensions.spec.ts` is the unit test for this rule.

## Notes
- The `v-bind="props"` skip is deliberate. The rule cannot see what the spread carries, so it does not report those elements.
- The attribute check only tests whether the attribute is present. It does not check the attribute's value.
