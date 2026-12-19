---
source: tests/unit/scripts/eslint/navigation-is-a-link.spec.ts
generated_at: 2026-12-19T12:28:46.833795+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/navigation-is-a-link.spec.ts

## Purpose
Vitest unit tests for the `navigation-is-a-link` ESLint rule. The rule reports a click handler whose only job is `router.push` or `router.replace`, written inline or via a same-file function. For the inline form it suggests `:to` instead. The tests run the rule on `.vue` sources so the template is parsed.

## Key elements
- **RuleTester setup**: `RuleTester.describe` and `RuleTester.it` are set to vitest's `describe` and `it`, because vitest has no globals.
- **`tester`**: a `RuleTester` using `vue-eslint-parser`, with `@typescript-eslint/parser` for the script, `ecmaVersion: 'latest'` and `sourceType: 'module'`.
- **`sfc(template, script?)`**: builds a test case from an in-memory `.vue` source (the filename given to ESLint is the virtual name `a.vue`). It has a `<template>` and, if a script is given, a `<script setup lang="ts">`.
- **`tester.run('navigation-is-a-link', navigationIsALink as never, …)`**: the rule is cast to `never` to satisfy the RuleTester types.
- **Valid cases**:
  - A `:to` binding, a handler that does other work such as an API save, and an empty `v-btn`.
  - A handler that saves and then pushes.
  - `router.back()`, whether inline or through a function.
  - `other.push(1)`, where the object is not `router`.
  - An unresolved handler identifier.
- **Invalid cases**: all report `messageId: 'useLink'` with `data.method` set to `push` or `replace`.
  - Inline `router.push('/x')` suggests `addTo`, with output `:to="'/x'"`.
  - Inline `$router.replace({ name: 'home' })` suggests `addTo`, with output `:to="{ name: 'home' }" replace`.
  - An inline arrow function, `() => router.push(...)`, is reported with no suggestions.
  - Same-file handlers are reported with no suggestions. These are an arrow function, an `async function` with `await router.push`, and a block-bodied arrow with `return router.replace`.

## Relationships
- Imports `navigationIsALink` from `scripts/eslint/navigation-is-a-link.ts`, the rule under test, and exercises it only through `RuleTester`.

## Notes
- The `addTo` suggestion appears only for direct inline calls. Arrow-function and function-reference handlers are reported without a suggestion.
- `replace` is carried over to the suggestion as a `replace` attribute on the element. `push` adds nothing.
- A `$router` prefix counts as a router (inline `$router.replace` is reported).
