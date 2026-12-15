---
source: tests/unit/scripts/eslint/template-directive-description.spec.ts
source_sha256: 9e123f432469b07ddd4e3a83051c30e62d6153a2ce61b1da57bdf6725023042f
context_sha256: aedb034e40943ef93889d2bd158506bc5f63e934ce81b8c3b560a1c0a0bdc4a4
generated_at: 2026-12-14T15:03:56.882850+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/template-directive-description.spec.ts

## Purpose
Unit tests for the custom ESLint rule `templateDirectiveDescription`, which reports an `eslint-disable` directive comment in a Vue template that gives no reason. The tests run the rule through ESLint's `RuleTester` against `.vue` sources parsed with `vue-eslint-parser`.

## Key elements
- **`RuleTester.describe` / `RuleTester.it` assignments**: point `RuleTester` at vitest's `describe` and `it`, because vitest has no globals.
- **`tester`**: a `RuleTester` configured with `vue-eslint-parser`, `ecmaVersion: 'latest'` and `sourceType: 'module'`.
- **`tester.run('template-directive-description', ...)`**: runs the rule (cast `as never`) against these cases:
  - **Valid**:
    - `eslint-disable-next-line` with a `-- reason` description.
    - An ordinary template comment, which is not a directive.
    - A file with only a `<script setup>` block and no template.
  - **Invalid** (each expects one `missingDescription` error):
    - `eslint-disable-next-line vue/no-v-html` with no description.
    - A bare `eslint-disable`.
    - `eslint-disable-line vue/no-v-html` with no description.

## Relationships
- Imports `templateDirectiveDescription` from `scripts/eslint/template-directive-description.ts`, the rule under test. The tests rely on its `missingDescription` message ID.

## Notes
- The Vue parser is required because the rule reads template comments, which the default parser does not produce.
- Only template comments are exercised. Script-block directives are not covered here.
