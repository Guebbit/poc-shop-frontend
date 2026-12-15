---
source: src/modules/stats/tests/mermaid-chart-import-fails.spec.ts
source_sha256: 8d9eddd58c18a131ebbbab1c75de351213fa7910541b60e26843f6c74382114d
context_sha256: f0575905f156157215f24739d3d0152c131d0deb76e118a51363e8024d5e0612
generated_at: 2026-12-14T12:53:50.221941+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/mermaid-chart-import-fails.spec.ts

## Purpose
A Vitest unit test covering the failure path of `MermaidChart`. When the Mermaid chunk can't be loaded (offline, stale deploy, or a browser too old for Mermaid 12), the dynamic `import('mermaid')` rejects. The test checks that the component shows a "failed" state instead of leaving a blank box. The table view still holds the numbers.

## Key elements
- `vi.mock('mermaid', ...)`: the factory throws `Error('Failed to fetch dynamically imported module')`. This makes `import('mermaid')` reject, simulating a failed chunk fetch.
- `wireModulesIntoCore()`: called at module load, before the tests run, to set up module wiring for the unit test environment.
- `beforeEach(() => loadLocale('en'))`: loads the English locale before each test.
- Test `shows the failed state instead of a blank box`:
  - Mounts `MermaidChart` with `definition: 'pie\n "a" : 1'` and `label: 'Sales per day'`. The `vuetify` and `i18n` plugins are installed.
  - Awaits `flushPromises()`.
  - Asserts that `[data-test=stats-chart-failed]` exists and that no `svg` is rendered.

## Relationships
- `src/modules/stats/components/MermaidChart.vue`: the component under test. The test relies on its `definition` and `label` props, its lazy `import('mermaid')`, and the `data-test="stats-chart-failed"` marker it renders on failure.
- `tests/support/unit/wire-modules.ts`: supplies `wireModulesIntoCore`, which is called once at the top of the file.
- It also uses `@/i18n` (`i18n`, `loadLocale`) and `@/ui/vuetify` as mount plugins.

## Notes
- The mock works by throwing inside the factory. It doesn't return a stub module.
- The test finds the failed state through the `data-test` attribute, not through text. It doesn't check the localized message.
