---
source: tests/unit/ui/card-detail.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T15:07:53.548739+00:00
=======
generated_at: 2026-12-19T06:46:28.523143+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/card-detail.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `CardDetail.vue`, the detail-page card shell. They cover the only logic in the component, the heading: it renders when a `title` is given (with an optional subtitle and an actions slot beside it) and is omitted otherwise, so a card used as a bare shell stays bare.

## Key elements
- `mountCard(props, slots)`: test helper that mounts `CardDetail` with the given props and slots. It always supplies a default slot (`<p data-test="body">body</p>`) and installs the Vuetify plugin globally. Passed slots are merged over the default.
- `describe('CardDetail heading')` contains three tests:
  - No title: no `h3` is rendered, but the default slot body still renders.
  - Title and subtitle: the `h3` shows the title. The `p.mt-1` subtitle appears only when `subtitle` is given.
  - `title-actions` slot: its content (`[data-test=act]`) renders when a title is set.

## Relationships
This file has no graph neighbors. It is a standalone spec that imports the component under test (`CardDetail` from `@/ui/organisms/CardDetail.vue`) and the shared Vuetify instance (`@/ui/vuetify`), which it installs as a plugin so Vuetify components resolve during mounting. It also uses `mount` from `@vue/test-utils` and `describe`/`it`/`expect` from `vitest`.

## Notes
- Assertions rely on markup details: the heading is an `h3` and the subtitle is a `p` with the `mt-1` class. Changing those tags or classes will break the tests.
- The `title-actions` test only checks that the slot renders with a title. It does not cover the slot when no title is given.
=======
Vitest unit tests for `CardDetail.vue`, the detail-page card shell. They check that the heading is the only conditional logic: it renders when a `title` is given, and not at all otherwise, so a card used as a bare shell stays bare.

## Key elements
- `mountCard(props, slots)`: helper that mounts `CardDetail` with the Vuetify plugin. It always supplies a default slot (`<p data-test="body">body</p>`), and the caller's slots are merged over it.
- `describe('CardDetail heading')` with three tests:
  - **No title:** no `h3` is rendered, but the default-slot body still is.
  - **Title and subtitle:** the title renders in an `h3`. The subtitle renders in `p.mt-1` only when a `subtitle` is given.
  - **`title-actions` slot:** content passed to this slot renders when a title is present.

## Relationships
The file has no graph neighbors. It is a standalone test module. Its only dependencies are the component under test (`CardDetail.vue`), the shared Vuetify instance, and the `vitest` and `@vue/test-utils` libraries.

## Notes
- Assertions select by markup (`h3`, `p.mt-1`) and by `data-test` attributes. Changing the heading tag or the subtitle's spacing class would break these tests.
- The `title-actions` test only covers the case where a title is given. It doesn't check whether the slot renders without a title.
>>>>>>> core
