---
source: tests/unit/scripts/eslint/mobile-strategy.spec.ts
generated_at: 2026-12-19T12:28:34.988399+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/eslint/mobile-strategy.spec.ts

## Purpose
Unit tests for the `mobileStrategy` ESLint rule. The rule reports a dialog, a data table or a plain table that lacks its phone strategy. It inspects the template, so every case runs through `vue-eslint-parser` on `.vue` filenames.

## Key elements
- **RuleTester setup**: `RuleTester.describe` and `RuleTester.it` are set to vitest's `describe` and `it`, because vitest has no globals.
- **`tester`**: a `RuleTester` configured with `vueParser`. It passes `@typescript-eslint/parser` as the inner script parser, with `ecmaVersion: 'latest'` and `sourceType: 'module'`.
- **`tester.run('mobile-strategy', mobileStrategy as never, …)`**: runs the valid and invalid cases. The `as never` cast bypasses the rule's type.
- **Valid cases**:
  - `<v-dialog>` with `:fullscreen="fullscreen"` or the bare `fullscreen` attribute.
  - `<v-table>` with `v-focusable-scroll="t('x')"`.
  - `<v-data-table-server>` in a file named `DataTable.vue` under `ui/organisms`, the wrapper where a Vuetify data table may be rendered.
  - A plain `<v-card>`.
- **Invalid cases** (message IDs):
  - `<v-dialog max-width="420">` gives `dialogNotFullscreen`.
  - `<v-data-table>` in a view file (`views/List.vue` under a module) gives `tableOutsideDataTable`.
  - `<v-table v-focusable-scroll />` with no value gives `scrollWithoutName`.
  - `<v-table />` with no directive gives `scrollWithoutName`.

## Relationships
- Imports `mobileStrategy` from `scripts/eslint/mobile-strategy.ts`, the rule under test. The test asserts its `messageId`s: `dialogNotFullscreen`, `tableOutsideDataTable` and `scrollWithoutName`.

## Notes
- The data-table exemption depends on the filename. Only the `ui/organisms/DataTable.vue` wrapper is shown as allowed, and the same tag in a view file is reported.
- The `v-focusable-scroll` directive must carry a value (a name). Both a missing directive and an empty directive report `scrollWithoutName`.
