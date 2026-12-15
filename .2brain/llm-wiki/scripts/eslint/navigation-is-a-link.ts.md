---
source: scripts/eslint/navigation-is-a-link.ts
source_sha256: 2e4e384b15d95e684acf053e8008a5141bed1031f8faedc7fff6bef1a9138f06
context_sha256: f0f5182885113d6f78f9276703a56ed12d3fc7b117b61d6428769e9d69836e1b
generated_at: 2026-12-14T09:41:23.690116+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/navigation-is-a-link.ts

## Purpose
Defines the custom ESLint rule `local/navigation-is-a-link` for Vue templates. It flags an `@click` handler whose only job is `router.push(…)` or `router.replace(…)`, because navigation should be a link (`:to`) so that new-tab, Cmd/middle-click and address display work. The rule is based on Vercel Web Interface Guidelines items WIG:19 and WIG:98.

## Key elements
- `navigationIsALink`: the exported rule, built with `ESLintUtils.RuleCreator` (docs URL `docs/build/design-lint.md#<name>`). It is `type: 'problem'`, has no options, and has `hasSuggestions: true`. Its message ids are `useLink` and `addTo`.
- `asNavigation(node)`: recognises `router.push(…)` or `router.replace(…)` (also `$router`, non-computed member access, optionally awaited). It returns `{ method, target, argumentCount }`, or `undefined` if the node is not such a call.
- `soleExpression(fn)`: returns the single expression a function body consists of. It handles `() => x`, `() => { x; }` and `() => { return x; }`, and returns `undefined` for longer bodies.
- `findFunction(program, name)`: finds a top-level function declaration, or a variable initialised with a function, in the SFC script by name.
- `isNode` / `isFunction` / `FUNCTION_TYPES`: helpers that read parser nodes as plain data.
- `navigationOf(handler)` (inside `create`): classifies the click handler. It accepts an inline `VOnExpression` with exactly one statement (`inline: true`), an arrow or function expression, or an `Identifier` that resolves via `findFunction` to a function with a sole navigation call (both `inline: false`).
- `checkElement`: finds the `click` listener on an element and reports `useLink` at the listener's location. It attaches an `addTo` suggestion when allowed.

## Relationships
- Imports `findListener`, `forEachElement`, `ExpressionNode` and `TemplateElement` from `./template-elements`. `forEachElement(context, checkElement)` supplies the template traversal, and `findListener` locates the `click` listener.
- `scripts/eslint/index.ts` is a neighbor in the graph. It presumably registers this rule, but that is not visible in this file.
- `tests/unit/scripts/eslint/navigation-is-a-link.spec.ts` is the rule's unit test.

## Notes
- The rule never autofixes. It only offers suggestions.
- A suggestion is offered only when the handler is written inline, the call has exactly one argument, and the argument's source text contains no double quote. The rewrite replaces `@click` with `:to="<target>"`, plus a bare ` replace` attribute for `router.replace`.
- Handlers that are functions or identifiers are reported without a suggestion.
- Only a handler that is exactly one navigation call is flagged. Handlers with more statements, or computed or other receivers such as `this.$router`, are ignored.
- Identifier lookup only covers top-level functions in the same SFC script.
