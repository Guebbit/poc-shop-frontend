---
source: src/modules/stats/components/StatsPeriodForm.vue
source_sha256: c0fa90c71aefb7ca6330a40f6bfc309e212d19d0323c2c26fcc0457721db0f34
context_sha256: 96ef58e7387da9859f0dd6f4d99bf9da765d5fc3316eaf3228e624ba2e8b2490
generated_at: 2026-12-14T12:50:32.548124+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/components/StatsPeriodForm.vue

## Purpose
The period picker shown at the top of the stats pages. It has two date fields, a bucket-size (interval) select and a set of preset buttons. It edits a local draft and emits `apply` only for a period that passes `periodProblem`. An impossible range is therefore explained inline instead of being rejected by the API with a 422.

## Key elements
- **Props**: `modelValue: StatsPeriodChoice` is the currently applied period. `limits?: StatsLimits` holds the API's period ceilings.
- **Emit**: `apply(period: StatsPeriodChoice)` fires with a valid period.
- **`draft`**: a ref copy of `modelValue` that the fields edit. It is seeded once from props, and an ESLint disable comment marks that as intentional.
- **`intervalChosen`**: set when the visitor picks a bucket size by hand. While it is false, the interval follows the date range.
- **`problem`**: computed from `periodProblem(draft, limits)`. It is `undefined` when the draft is valid. The values `'invalid'` and `'reversed'` are handled specially.
- **`intervalOptions`**: built from the `StatsInterval` enum values, with titles from the i18n key `stats-page.interval-<value>`.
- **Watchers**:
  - When `from` or `to` changes and no interval was chosen by hand, the interval is set with `autoInterval(from, to)`. This is skipped when `problem` is `'invalid'` or `'reversed'`.
  - When `props.modelValue` changes, the draft is replaced with a copy of it.
- **`chooseInterval`**: sets the interval and marks it as hand-picked.
- **`applyPreset`**: resets `intervalChosen`, sets the draft to `presetPeriod(preset, new Date())`, and emits `apply` immediately.
- **`apply`**: emits a copy of the draft only when `problem === undefined`. It is wired to the form submit.
- **Template**: a `v-card` containing a `novalidate` form. The form has `v-text-field` date inputs, a `v-select` for the interval, an error paragraph (`role="alert"`) and an Apply button. The Apply button is disabled while there is a problem. One button per entry in `PERIOD_PRESETS` follows it.
- **`data-test` hooks**: `stats-period-form`, `stats-from`, `stats-to`, `stats-interval`, `stats-period-problem`, `stats-apply` and `stats-preset-<preset>`.
- **Named script block**: a separate plain `<script>` sets `name: 'StatsPeriodForm'`, because `<script setup>` cannot declare a name.

## Relationships
- `src/modules/stats/domain/enums.ts` provides the `StatsInterval` enum, used to build the interval options.
- `src/modules/stats/domain/index.ts` provides `PERIOD_PRESETS`, `autoInterval`, `periodProblem`, `presetPeriod`, and the `PeriodPreset` and `StatsPeriodChoice` types. `src/modules/stats/domain/period.ts` is a graph neighbor and presumably defines the period logic that `index.ts` re-exports, but this file doesn't import it directly.
- `StatsInterval` (as a type) and `StatsLimits` are imported from `@types`.
- `src/modules/stats/tests/stats-period-form.spec.ts` is the spec for this component. It likely uses the `data-test` hooks.
- `src/modules/stats/views/StatsDashboard.vue` and `src/modules/stats/views/StatsProductSales.vue` are neighbors in the dependency graph. They presumably host this form and handle its `apply` event, but the file itself doesn't show that.
- `src/modules/stats/index.ts` is also a graph neighbor. This file doesn't show how it relates.

## Notes
- The draft owns its state after the first render. Later changes to `modelValue` overwrite it, which discards any unapplied edits.
- Presets apply immediately, without a separate click on Apply. The interval is reset to auto-follow mode.
- The error message uses the i18n key `stats-page.problem-<problem>` and passes `limits?.maxRangeDays` as `days`.
