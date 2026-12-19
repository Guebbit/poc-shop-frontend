---
source: tests/unit/scripts/eslint/no-hover-only.spec.ts
source_sha256: e17fd54e1d9b5d696ae547dd62635825812c2f2a7faa48fa90a45bacbf0536c2
context_sha256: 87d73f333de78d832bea40cf29f25fce67573d3822b00a09de9de5bc8370613d
<<<<<<< HEAD
generated_at: 2026-12-14T15:03:15.163951+00:00
=======
generated_at: 2026-12-19T06:44:33.476915+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/no-hover-only.spec.ts

## Purpose
<<<<<<< HEAD
Unit tests for the `noHoverOnly` ESLint rule. The rule flags interactions that a phone or keyboard user cannot reach: hover with no tap equivalent, menus that open only on hover, gesture-only controls, and native tooltips on clipped text. The spec runs the rule against `.vue` templates and checks which sources pass and which report errors.

## Key elements
- **Runner wiring:** `RuleTester.describe` and `RuleTester.it` are set to vitest's `describe` and `it`, because vitest has no globals and `RuleTester` looks for its runner on those statics.
- **`tester`:** a `RuleTester` configured with `vue-eslint-parser` as the parser and `@typescript-eslint/parser` for script blocks (`ecmaVersion: 'latest'`, `sourceType: 'module'`), so templates are parsed.
- **`tester.run('no-hover-only', noHoverOnly as never, …)`:** the test suite. The rule is cast `as never` to get past the typing. Every case uses a placeholder `.vue` filename, which is only there so the Vue parser handles the source.
- **Valid cases** (no report):
  - A hover handler paired with `@click`.
  - `@click` alone.
  - `v-menu` with both `open-on-hover` and `open-on-click`.
  - A bare `v-menu`.
  - `draggable="false"` and `:draggable="false"`.
  - A `title` on text that is not clipped (`class="text-sm"`).
- **Invalid cases** (by `messageId`):
  - `hoverHandler`: `@mouseenter` or `@pointerover` with no click.
  - `openOnHover`: `v-menu open-on-hover` alone.
  - `gestureOnly`: `@contextmenu.prevent`, `v-touch`, and `draggable="true"` with `@drop`. The last case yields two `gestureOnly` errors.
  - `hoverTitle`: `title` or `:title` combined with clipping classes (`line-clamp-1`, `truncate`).

## Relationships
- Imports `noHoverOnly` from `scripts/eslint/no-hover-only.ts`, the only module under test. The message IDs asserted here (`hoverHandler`, `openOnHover`, `gestureOnly`, `hoverTitle`) must match the ones that rule defines.

## Notes
- Each `v-menu`, `draggable`, and `title` case is a template-level check; none of the cases exercises script content.
- The `hoverTitle` check appears to depend on class names that indicate clipping (`line-clamp-*`, `truncate`). The cases don't show whether other clipping classes are detected.
=======
Vitest unit tests for the custom ESLint rule `no-hover-only`. The rule flags interactions that a phone or keyboard user cannot reach: hover with no tap, menus that open only on hover, gestures with no control, and native tooltips on clipped text. The tests run the rule against Vue single-file component templates.

## Key elements
- **RuleTester wiring**: `RuleTester.describe` and `RuleTester.it` are assigned from vitest's `describe` and `it`, because vitest has no globals.
- **`tester`**: a `RuleTester` configured with `vue-eslint-parser` as the parser and `@typescript-eslint/parser` for script blocks (`ecmaVersion: 'latest'`, `sourceType: 'module'`), so templates are parsed.
- **`tester.run('no-hover-only', noHoverOnly as never, …)`**: runs the valid and invalid cases. Every case uses a `.vue` filename, so the Vue parser handles the template.
  - **Valid cases**
    - `@mouseenter` paired with `@click`.
    - `@click` alone.
    - `v-menu` with both `open-on-hover` and `open-on-click`.
    - A bare `v-menu`.
    - `draggable="false"` and `:draggable="false"`.
    - A `title` on text with no clipping class (`text-sm`).
  - **Invalid cases, by `messageId`**
    - `hoverHandler`: `@mouseenter` or `@pointerover` alone.
    - `openOnHover`: `v-menu open-on-hover` alone.
    - `gestureOnly`: `@contextmenu.prevent`, `draggable="true"` with `@drop` (two errors), and `v-touch`.
    - `hoverTitle`: `title` or `:title` combined with the clipping classes `line-clamp-1` or `truncate`.

## Relationships
- Imports `noHoverOnly` from `scripts/eslint/no-hover-only.ts`, the rule under test. The spec relies on that rule's `messageId`s: `hoverHandler`, `openOnHover`, `gestureOnly` and `hoverTitle`.

## Notes
- The rule is cast `as never` to satisfy `RuleTester`'s typing.
- `draggable="true"` with `@drop` yields two `gestureOnly` errors, one per offending attribute or handler.
>>>>>>> core
