---
source: tests/unit/scripts/eslint/no-hover-only.spec.ts
source_sha256: e17fd54e1d9b5d696ae547dd62635825812c2f2a7faa48fa90a45bacbf0536c2
context_sha256: 87d73f333de78d832bea40cf29f25fce67573d3822b00a09de9de5bc8370613d
generated_at: 2026-12-19T12:28:57.286305+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/no-hover-only.spec.ts

## Purpose
Unit tests for the custom ESLint rule `no-hover-only`. The rule flags interactions that a phone or keyboard cannot reach: hover with no tap equivalent, menus that open only on hover, gestures with no alternative control, and native tooltips on clipped text. The spec checks which Vue template snippets the rule accepts and which it reports.

## Key elements
- **Vitest and RuleTester wiring**: `RuleTester.describe` and `RuleTester.it` are set to vitest's `describe` and `it`, because vitest has no globals.
- **`tester`**: a `RuleTester` that uses `vue-eslint-parser` with `@typescript-eslint/parser` for script blocks. This lets the template be parsed. Every case sets a placeholder `.vue` filename so the source is treated as a Vue file.
- **`tester.run('no-hover-only', noHoverOnly as never, …)`**: runs the rule against the cases below.
  - **Valid cases**
    - A hover handler paired with `@click`.
    - `@click` alone.
    - `v-menu` with both `open-on-hover` and `open-on-click`, or with neither.
    - `draggable="false"` and `:draggable="false"`.
    - A `title` on text that is shown in full (`text-sm`).
  - **Invalid cases, by message ID**
    - `hoverHandler`: `@mouseenter` or `@pointerover` with no click.
    - `openOnHover`: `v-menu open-on-hover` alone.
    - `gestureOnly`: `@contextmenu.prevent`, `v-touch`, and `draggable="true"` with `@drop`. The last one reports two errors.
    - `hoverTitle`: `title` or `:title` combined with the clipping classes `line-clamp-1` or `truncate`.

## Relationships
- Imports `noHoverOnly` from `scripts/eslint/no-hover-only.ts`, which is the rule under test. The spec uses the message IDs `hoverHandler`, `openOnHover`, `gestureOnly` and `hoverTitle`, so they must match that module.

## Notes
- The rule is cast `as never` to get past `RuleTester`'s type expectations.
- The `title` check depends on the element's classes. A title on non-clipped text is valid, while one with `line-clamp-*` or `truncate` is reported.
