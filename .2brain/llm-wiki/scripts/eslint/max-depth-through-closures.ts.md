---
source: scripts/eslint/max-depth-through-closures.ts
source_sha256: 497d17bf742c673a47a87a3cc5f20f7689e67b308980f4038b6b58d61b566457
context_sha256: e188506c462dd43473e73df999a3b168c415a5e5cbac734247a9ea1adaffe480
generated_at: 2026-12-14T09:41:03.173330+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/max-depth-through-closures.ts

## Purpose
A custom ESLint rule (`maxDepthThroughClosures`) that limits block nesting while continuing to count through callbacks. ESLint's built-in `max-depth` resets to zero inside every function, so a `.then` callback or an arrow passed to `.map` hides the nesting depth a reader still carries. This rule keeps counting through those closures.

## Key elements
- `maxDepthThroughClosures`: the exported rule, built with `ESLintUtils.RuleCreator.withoutDocs`. It is a `suggestion` rule with a single `tooDeep` message and a schema accepting `{ max: integer >= 0 }`. It registers a `check` handler on every node type in `LEVEL_OPENERS`.
- `RuleOptions`: the exported config interface, with an optional `max` (the deepest allowed level).
- `DEFAULT_MAX`: `3`, used when the rule is enabled without a number.
- `LEVEL_OPENERS`: the statements checked: `if`, `for`, `for…in`, `for…of`, `while`, `do…while`, `switch`, `try`.
- `opensLevelFor(parent, child)`: decides whether `child` sits one level deeper under `parent`.
  - An `if` test, a loop header, and a `switch` discriminant stay on the outer level.
  - An `else if` opens no level of its own.
- `isElseIf`: detects an `if` that is the `alternate` of another `if`.
- `restartsDepth`: true for nodes where the count restarts at 0. These are function declarations, methods, property definitions, static blocks, the abstract TS variants, and object-literal methods, getters and setters.
- `levelOf(node, reported)`: walks up the parents, counting levels. It returns `undefined` if an ancestor is already reported.

## Relationships
- `scripts/eslint/index.ts` is a neighbor in the dependency graph. The rule is exported for use there; the file doesn't show how it is registered.
- `tests/unit/scripts/eslint/max-depth-through-closures.spec.ts` is the rule's unit test.

## Notes
- Arrow functions and non-method function expressions neither add depth nor reset it. A function declaration, class member, or object-literal method resets it.
- Only the first block past `max` is reported. A `reported` set suppresses any nested blocks inside it.
- The report message includes `{{level}}` and `{{max}}`.
- `else if` nodes are skipped in `check`, so a chain is counted once at the head `if`.
