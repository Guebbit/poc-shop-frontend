---
source: scripts/eslint/template-directive-description.ts
source_sha256: d8ff672b25c510107f5af9a6699d526bc2f3a682c47963a6e1812384c71a3240
context_sha256: 9a42b735256884baecb622c9300404795a0f80ad661781a46945cfd4f177be04
generated_at: 2026-12-14T09:41:58.125555+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/template-directive-description.ts

## Purpose
Defines a custom ESLint rule, `template-directive-description`, that requires every `<!-- eslint-disable… -->` comment in a Vue template to carry a reason. `@eslint-community/eslint-comments/require-description` only reads script comments, so a reason-less template disable would otherwise pass every other rule.

## Key elements
- `templateDirectiveDescription`: the exported rule, built with `ESLintUtils.RuleCreator`. It has type `problem`, no options, one message id (`missingDescription`), and its docs URL is `docs/build/design-lint.md#<name>`.
- `templateComments(program)`: reads `templateBody.comments` off a `vue-eslint-parser` `Program` node. It returns `[]` when there is no `templateBody`, as in a `.ts` file or a template-less SFC.
- `DISABLE_DIRECTIVE`: regex matching `eslint-disable`, `eslint-disable-line` and `eslint-disable-next-line` at the start of the comment text.
- `DESCRIPTION_SEPARATOR`: regex matching a run of two or more dashes surrounded by whitespace (` -- `). This is the separator ESLint documents between a directive and its reason.
- `TemplateComment`: local interface (`value`, `loc`) describing the parser's untyped comment nodes.
- `Options` and `MessageIds`: the type parameters passed to `RuleCreator`.

## Relationships
- `scripts/eslint/index.ts` is a neighbor in the dependency graph. The rule is exported from this file for it to use.
- `tests/unit/scripts/eslint/template-directive-description.spec.ts` is the unit test for this rule.

## Notes
- The check runs on `Program:exit`, so the whole file, template included, is parsed before any report.
- Each offending comment is reported once, at the comment's own `loc`.
- The description check splits on ` -- ` the same way `vue/comment-directive` does, so the two agree on what counts as a description.
- The rule does not detect unused template disables. That is `vue/comment-directive`'s job.
- Script comments are deliberately ignored.
