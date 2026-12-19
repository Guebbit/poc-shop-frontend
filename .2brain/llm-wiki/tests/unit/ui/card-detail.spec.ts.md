---
source: tests/unit/ui/card-detail.spec.ts
generated_at: 2026-12-19T12:31:18.483701+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/card-detail.spec.ts

## Purpose
Vitest unit tests for the `CardDetail.vue` organism, the detail-page card shell. They cover the heading, which is the only logic in the component. The heading renders when a `title` is given, with an optional subtitle and an actions slot beside it. Without a title it doesn't render, so a card used as a bare shell stays bare.

## Key elements
- `mountCard(props, slots)` is a local helper that mounts `CardDetail` with the Vuetify plugin. It always supplies a default slot (`<p data-test="body">body</p>`), and the caller's slots are merged over it.
- `describe('CardDetail heading')` holds three tests:
  - **No title:** no `h3` is rendered, and the default slot body still renders.
  - **Title and subtitle:** the title renders in an `h3`. The subtitle renders in `p.mt-1` only when `subtitle` is passed.
  - **`title-actions` slot:** content passed to the slot renders when a title is given (checked via `[data-test=act]`).

## Relationships
The file has no dependency-graph neighbors. It imports the component under test (`CardDetail.vue`) and a shared Vuetify instance, which it installs as a global plugin on mount. It also uses `mount` from `@vue/test-utils` and `describe`/`it`/`expect` from `vitest`.

## Notes
- Assertions depend on markup details: the `h3` tag, the `p.mt-1` class selector and `data-test` attributes. Changing the heading's tag or spacing class will break these tests.
- The `title-actions` test only passes a title, so it doesn't show whether the slot renders without one.
