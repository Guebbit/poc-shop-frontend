---
source: tests/unit/scripts/eslint/mobile-strategy.spec.ts
<<<<<<< HEAD
source_sha256: 6b583685ea955bb2f12e19bf3f028de45857787633b365ad6750ebe22655db41
context_sha256: d6b0007735677ab5893ab712a831d21b79bfad85215164ac89451483edf9ba9e
generated_at: 2026-12-14T15:02:51.122535+00:00
=======
generated_at: 2026-12-19T06:44:12.740288+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/mobile-strategy.spec.ts

## Purpose
<<<<<<< HEAD
Unit tests for the `mobileStrategy` ESLint rule in `scripts/eslint/mobile-strategy.ts`. The rule reports dialogs, data tables and plain tables that lack their phone strategy. Because the rule inspects the template, every case is parsed as a `.vue` source through `vue-eslint-parser`.

## Key elements
- **RuleTester setup**: `RuleTester.describe` and `RuleTester.it` are assigned from vitest, because vitest has no globals and RuleTester looks for its runner on those statics.
- **`tester`**: a `RuleTester` configured with `vue-eslint-parser` as the parser, with `@typescript-eslint/parser` for script blocks (`ecmaVersion: 'latest'`, `sourceType: 'module'`).
- **`tester.run('mobile-strategy', mobileStrategy as never, …)`**: runs the valid and invalid cases. The rule is cast with `as never` to satisfy RuleTester's typing.
- **Valid cases**:
  - `<v-dialog>` with a `:fullscreen` binding or a bare `fullscreen` attribute.
  - `<v-table>` with `v-focusable-scroll="t('x')"`.
  - `<v-data-table-server>` in a file at `src/ui/organisms/DataTable.vue` (the test passes an absolute-style path ending in that), the wrapper that is the only allowed place for a Vuetify data table.
  - A `<v-card>`, which the rule does not check.
- **Invalid cases** and their message IDs:
  - `<v-dialog max-width="420">` reports `dialogNotFullscreen`.
  - `<v-data-table>` in a module view (a path of the form `src/modules/<module>/views/<View>.vue`) reports `tableOutsideDataTable`.
  - `<v-table v-focusable-scroll />` (directive with no value) reports `scrollWithoutName`.
  - A bare `<v-table />` reports `scrollWithoutName`.

## Relationships
- Imports `mobileStrategy` from `scripts/eslint/mobile-strategy.ts` and tests it. That file defines the rule and its message IDs: `dialogNotFullscreen`, `tableOutsideDataTable` and `scrollWithoutName`.

## Notes
- The test depends on the filename: `DataTable.vue` under `src/ui/organisms/` is exempt, while the same tag in a module view is reported.
- A `v-focusable-scroll` directive must carry a value (an accessible name, as in `t('x')`). Omitting the directive or leaving its value empty gives `scrollWithoutName`.
=======
Unit tests for the `mobileStrategy` ESLint rule. The rule reports a dialog, a data table or a plain table that lacks its phone strategy. It inspects the template, so every case is parsed as a `.vue` source through `vue-eslint-parser`.

## Key elements
- **Vitest–RuleTester wiring**: `RuleTester.describe` and `RuleTester.it` are set to Vitest's `describe` and `it`, because Vitest has no globals.
- **`tester`**: an ESLint `RuleTester` configured with `vue-eslint-parser`, using `@typescript-eslint/parser` for script blocks (`ecmaVersion: 'latest'`, `sourceType: 'module'`).
- **`tester.run('mobile-strategy', mobileStrategy as never, …)`**: runs the valid and invalid cases. The rule is cast with `as never` to get past typing.
- **Valid cases**:
  - `<v-dialog>` with `:fullscreen` bound, or with a bare `fullscreen`.
  - `<v-table v-focusable-scroll="t('x')">`.
  - `<v-data-table-server>` in a file named `DataTable.vue` under `src/ui/organisms/`, the wrapper and the one allowed place for a Vuetify data table.
  - `<v-card>`, which the rule doesn't cover.
- **Invalid cases** (by `messageId`):
  - `dialogNotFullscreen`: `<v-dialog max-width="420">`.
  - `tableOutsideDataTable`: `<v-data-table>` in a module view file (`src/modules/…/views/List.vue` in the test).
  - `scrollWithoutName`: `<v-table v-focusable-scroll>` with no value.
  - `scrollWithoutName`: `<v-table>` with no directive.

## Relationships
- Imports `mobileStrategy` from `scripts/eslint/mobile-strategy.ts`. That is the only rule under test, and the spec checks its `messageId`s and filename-dependent behavior.

## Notes
- Whether a data table is allowed depends on the filename. Only the `src/ui/organisms/DataTable.vue` path is exempt. Other `.vue` paths, such as a module view, report `tableOutsideDataTable`.
- Tests assert on `messageId`s only, not on message text.
- The file paths used in the cases are test fixtures passed as `filename`. They are not read from disk.
>>>>>>> core
