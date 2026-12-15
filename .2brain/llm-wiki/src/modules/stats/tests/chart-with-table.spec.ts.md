---
source: src/modules/stats/tests/chart-with-table.spec.ts
source_sha256: 0949cfe1cf360a069a41e4630946466d5bf14d1c5c284da06a463b0fddb58f35
context_sha256: 494d6e69c158df8d8bf21a132c33f30fd3cf92785dad098c2897104273d94991
generated_at: 2026-12-14T12:53:02.020985+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/chart-with-table.spec.ts

## Purpose
Vitest spec for the `ChartWithTable` component. It checks which source the chart is given, that the table shows the same numbers as the chart, and that the CSV download is built from the same rows. The Mermaid renderer is stubbed because it has its own spec.

## Key elements
- `downloadBlob`: a `vi.hoisted` mock. `vi.mock('@guebbit/js-toolkit', ...)` swaps it in and keeps the rest of the toolkit's real exports.
- `MermaidStub`: replaces `MermaidChart`. It renders `<pre data-test="stub-chart">` containing the `definition` prop, so tests can read the source the chart received.
- `CHART`: a `ChartModel` fixture with labels `Oct 1` and `=Oct 2`, one `bar` series named `Total sales`, and values `[10, 20.5]`. The `=` prefix is there to test formula neutralisation.
- `mountBlock(chart?, kind?)`: mounts `ChartWithTable` with the `vuetify` and `i18n` plugins, the stub, and props `labelTitle: 'Period'` and `fileName: 'sales'`.
- `beforeEach`: clears mocks and awaits `loadLocale('en')`.
- Test cases:
  - An `xy` kind produces source starting with `xychart-beta`. A `pie` kind produces source starting with `pie `.
  - Clicking `chart-toggle` hides the stub and shows table rows `['Oct 110', '=Oct 220.5']`. It also sets `aria-pressed="true"`. A second click brings the chart back.
  - Clicking `chart-csv` calls `downloadBlob` with `"Period,Total sales\r\nOct 1,10\r\n'=Oct 2,20.5"`, `'sales.csv'` and `'text/csv'`. The formula-like label gets a leading `'`.
  - With empty labels and values, `chart-empty` is shown and the toggle and CSV controls are absent.

## Relationships
- `src/modules/stats/components/ChartWithTable.vue`: the component under test. The spec uses its props `chart`, `kind`, `labelTitle` and `fileName`, and the `data-test` hooks `chart-toggle`, `chart-table`, `chart-csv` and `chart-empty`.
- `src/modules/stats/domain/index.ts` (with `src/modules/stats/domain/chart.ts`): the spec imports the `ChartModel` type from the domain index and builds its fixture from it.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time, before the type import, to set up module wiring for the test.
- `@/i18n` and `@/ui/vuetify`: supply the plugins and the English locale.

## Notes
- The tests only assert on the stub's `definition` text and on the table and CSV output. They do not check chart drawing.
- Tests return promises (`trigger(...).then(...)`) instead of using `async`/`await`.
