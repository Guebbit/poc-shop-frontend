---
source: tests/unit/scripts/eslint/navigation-is-a-link.spec.ts
source_sha256: a2405fb9b41d1f8e41bce852ee75b591c4ec2e1236939cc3b4034e0d4324d30a
context_sha256: d6b3d06c29cb2fbbce34bd7029e127014e24d2366334568497cfb1951e553f9e
generated_at: 2026-12-14T15:03:03.249086+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/navigation-is-a-link.spec.ts

## Purpose
Vitest-driven `RuleTester` suite for the custom ESLint rule `navigationIsALink`. The rule reports a click handler whose only job is `router.push` or `router.replace`, whether written inline or via a same-file function. For the inline form it suggests using `:to` instead. The tests run against `.vue` sources so the template is parsed.

## Key elements
- **`RuleTester.describe` / `RuleTester.it`**: assigned to vitest's `describe` and `it`, because RuleTester looks for a runner on these statics and vitest has no globals.
- **`tester`**: a `RuleTester` configured with `vue-eslint-parser` as the parser and `@typescript-eslint/parser` as the inner script parser (`ecmaVersion: 'latest'`, `sourceType: 'module'`).
- **`sfc(template, script?)`**: builds a test case from an in-memory `.vue` source (the filename is fixed). The code is a `<template>` plus an optional `<script setup lang="ts">`.
- **The `tester.run(...)` call**: runs the rule under the name `navigation-is-a-link`, cast `as never`, with the valid and invalid cases.
  - **Valid cases**:
    - a `:to` binding
    - a handler that does something else (`api.save()`)
    - a handler that saves and then pushes
    - `router.back()`
    - `other.push(1)`
    - an unknown handler
    - no click handler at all
  - **Invalid cases**: every error uses `messageId: 'useLink'`, with `data.method` set to `push` or `replace`.
    - Inline `router.push('/x')` suggests `addTo`, with output `:to="'/x'"`.
    - Inline `$router.replace({ name: 'home' })` suggests `addTo`, with output `:to="{ name: 'home' }" replace`.
    - An inline arrow function `() => router.push(...)` is reported with no suggestions.
    - Same-file handlers are reported with no suggestions. The forms covered are an arrow function, an `async function` with `await`, and a block body with `return router.replace(...)`.

## Relationships
- Imports `navigationIsALink` from `scripts/eslint/navigation-is-a-link.ts`. This is the only code under test, and it is cast `as never` when passed to the tester's `run`.

## Notes
- Suggestions are only expected for the inline call form. Arrow-wrapped inline handlers and handlers resolved through a same-file function are reported with `suggestions: []`.
- A handler that does anything besides navigate, such as saving first, is valid.
- Only `router`/`$router` with `push`/`replace` are flagged. `router.back()` and `other.push(1)` are not.
