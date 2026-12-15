---
source: src/modules/stats/tests/stats-period-form.spec.ts
source_sha256: ccf7262435809e4406fbd8f64ccfc6bc462b2d4a65e3d3f8ce881b76d8365165
context_sha256: d9745f3a51054338e51e836cf5fc9a232f45c11c0e690faf948d4d70143d9b1b
generated_at: 2026-12-14T12:54:32.046037+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/stats-period-form.spec.ts

## Purpose
Vitest component spec for `StatsPeriodForm`. It checks that the form emits `apply` only for a period the API will accept, explains why when it won't, and lets the bucket size (`interval`) follow the date range until the visitor picks one.

## Key elements
- `CURRENT`: the baseline `StatsPeriodChoice` (`2026-09-01` to `2026-09-30`, interval `day`), passed as `modelValue`.
- `mountForm()`: mounts `StatsPeriodForm` with the real `vuetify` and `i18n` plugins. It passes `limits` of `{ maxRangeDays: 731, maxBuckets: 400 }`.
- `applied(wrapper)`: returns the `apply` event payloads, or `[]` if none fired.
- `beforeEach(() => loadLocale('en'))`: makes the text assertions run against English strings.
- Test cases, all driven through `data-test` selectors:
  - Submitting unchanged emits `apply` with `CURRENT`.
  - Setting `from` after `to` shows a "must not be after" message in `stats-period-problem`, disables `stats-apply`, and a submit emits nothing.
  - Setting `from` to `2020-01-01` shows "at most 731 days".
  - Clicking the `stats-preset-last-7` preset emits `apply` straight away. The interval is `day`, `to` is a `YYYY-MM-DD` string, and `to` is 6 days after `from`.
  - Setting `from` to `2026-08-01` and submitting yields interval `week`, because the interval auto-widens.
  - Calling `setProps` with a new `modelValue` updates the `from` input to `2026-02-01`.

## Relationships
- Tests `src/modules/stats/components/StatsPeriodForm.vue` through its `modelValue` and `limits` props and its `apply` event.
- Imports the `StatsPeriodChoice` type from `src/modules/stats/domain/index.ts`. That barrel presumably re-exports the type from `src/modules/stats/domain/period.ts`. This spec only imports the type, so it has no direct dependency on `period.ts`.
- Calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` at module load, before any test runs, to set up module wiring.

## Notes
- `wireModulesIntoCore()` runs at top level, between the imports. It is imported via a relative path with a `.ts` extension.
- The preset test checks the `to` format and the 6-day span only, not today's actual date, so it stays stable over time.
- Tests return promise chains instead of using `async`/`await`.
