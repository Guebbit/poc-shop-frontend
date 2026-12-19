---
source: src/modules/stats/components/StatsPeriodForm.vue
source_sha256: 131be38fd72971ba1c06a9dfb3677d28e81b6f4e6102b887d6bd11f6d0f7c079
context_sha256: 96ef58e7387da9859f0dd6f4d99bf9da765d5fc3316eaf3228e624ba2e8b2490
generated_at: 2026-12-19T11:46:10.920583+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/components/StatsPeriodForm.vue

## Purpose
The period picker shown at the top of the stats pages. It has two date fields, a bucket-size (interval) select and preset buttons. It edits a local draft and emits `apply` only for a period that passes validation. An impossible range is explained inline instead of being sent to the API and rejected.

## Key elements
- **Props**: `modelValue: StatsPeriodChoice` is the currently applied period. `limits?: StatsLimits` holds the API's period ceilings.
- **Emit**: `apply(period: StatsPeriodChoice)`, fired with a copy of the draft.
- **`draft`**: a ref seeded once from `props.modelValue` (the lint rule is deliberately disabled for this). The fields edit it.
- **`intervalChosen`**: set to true once the visitor picks an interval by hand. While false, the interval follows the date range.
- **`problem`**: computed from `periodProblem(draft, limits)`. It is `undefined` when the draft is valid.
- **`intervalOptions`**: the `StatsInterval` enum values with translated titles (`stats-page.interval-*`).
- **Watchers**:
  - A change to `from` or `to` sets `draft.interval` with `autoInterval`. This only happens if no interval was chosen manually and the problem is not `invalid` or `reversed`.
  - A change to `props.modelValue` replaces the draft, e.g. after a link or a reset.
- **`chooseInterval`**: records a manual interval choice.
- **`applyPreset`**: clears `intervalChosen`, builds the draft with `presetPeriod(preset, shopToday(new Date(), shopTimeZone.value))`, and emits `apply` immediately.
- **`apply`**: emits only when `problem === undefined`. It runs on form submit.
- **Template**: a `v-card` containing a `novalidate` form. It has two date `v-text-field`s, a `v-select`, an error `<p role="alert">` with the translated `stats-page.problem-<problem>` message (passing `days: limits?.maxRangeDays`), a submit button disabled while there is a problem, and one tonal button per entry in `PERIOD_PRESETS`.
- A separate plain `<script>` block sets the component `name` to `StatsPeriodForm`, because `<script setup>` cannot declare one.

## Relationships
- Imports `PERIOD_PRESETS`, `autoInterval`, `periodProblem`, `presetPeriod` and the types `PeriodPreset` and `StatsPeriodChoice` from `../domain`. This is `src/modules/stats/domain/index.ts`, which presumably re-exports the logic in `src/modules/stats/domain/period.ts`.
- Imports the runtime `StatsInterval` enum directly from `src/modules/stats/domain/enums.ts`.
- Uses `shopTimeZone` and `shopToday` from `@/modules/shop` to compute "today" in the shop's time zone.
- Uses the `StatsInterval` and `StatsLimits` types from `@types`.
- Uses i18n keys under `stats-page.*`.
- `src/modules/stats/views/StatsDashboard.vue` and `src/modules/stats/views/StatsProductSales.vue` are neighbors in the graph. This file's header says every stats page opens with the picker, so they presumably embed it and handle `apply`.
- `src/modules/stats/index.ts` is also a neighbor.
- `src/modules/stats/tests/stats-period-form.spec.ts` tests it. The template exposes `data-test` hooks for this: `stats-period-form`, `stats-from`, `stats-to`, `stats-interval`, `stats-period-problem`, `stats-apply` and `stats-preset-<preset>`.

## Notes
- The form owns its draft after mount. Later `modelValue` changes overwrite it, which discards any unapplied edits.
- Presets apply immediately, with no separate submit.
- `apply` has its own guard, so pressing Enter while the draft is invalid does nothing, even though the button is disabled.
