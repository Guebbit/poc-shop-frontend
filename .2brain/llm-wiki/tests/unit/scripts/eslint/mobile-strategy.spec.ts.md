---
source: tests/unit/scripts/eslint/mobile-strategy.spec.ts
source_sha256: 6b583685ea955bb2f12e19bf3f028de45857787633b365ad6750ebe22655db41
context_sha256: d6b0007735677ab5893ab712a831d21b79bfad85215164ac89451483edf9ba9e
generated_at: 2026-12-14T15:02:51.122535+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/mobile-strategy.spec.ts

## Purpose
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
