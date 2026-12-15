---
source: tests/unit/scripts/eslint/max-depth-through-closures.spec.ts
source_sha256: 8f6418c732ae997d6bf3963e481acd16586a590d14ae0ff94212437fdc06c141
context_sha256: 432e0ccfb01b4621c7e32c72473a58e6ebba185f365b9b2026ca83b4569227bb
generated_at: 2026-12-14T15:02:39.617704+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/max-depth-through-closures.spec.ts

## Purpose
Vitest-driven ESLint `RuleTester` suite for the custom `max-depth-through-closures` rule. It pins down what counts as a nesting level, what depth a callback inherits, and what resets the count. Its snippets deliberately mirror the paired backend repo's cases, so both repos give the same answer for the same code shape.

## Key elements
- **`RuleTester.describe` / `RuleTester.it` assignment**: wires the tester to vitest's `describe`/`it`, since vitest has no globals.
- **`tester`**: a `RuleTester` configured with `ecmaVersion: 'latest'` and `sourceType: 'module'`.
- **`PROD`** (`[{ max: 3 }]`) and **`SPEC`** (`[{ max: 4 }]`): the production and test-file limits.
- **`tester.run('max-depth-through-closures', maxDepthThroughClosures as never, {...})`**: the single run, with `valid` and `invalid` case lists. Invalid cases expect the `tooDeep` message ID, often with the reported `line` and `data: { level, max }`.

## Relationships
- Imports `maxDepthThroughClosures` from `scripts/eslint/max-depth-through-closures.ts`, the rule under test. The cast `as never` bypasses type checking of the rule against `RuleTester`'s expected type.

## Notes
Behaviors the cases encode:
- **Depth carries through callbacks and arrows**, including an arrow returning a function expression. Nested callbacks add up. Plain `max-depth` would restart at a callback.
- **Class methods and object-literal methods restart at zero.** A file-level callback, such as a spec's `it`, also starts at zero.
- **`else if` chains open no extra level.**
- **A loop header, `switch` discriminant, or `else if` condition sits on the outer level.** A callback inside one does not count that construct as a level.
- **`catch` and `finally` are one level deeper than their `try`.**
- **With no option, the default limit is 3.**
- **One report per violation.** The first block past the limit is reported, once, with `level` and `max` in the message data.
- **Test files get a limit of 4, production code 3.**
