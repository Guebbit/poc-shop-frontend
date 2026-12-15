---
source: src/modules/orders/tests/user-purchase-hold-dialog.spec.ts
source_sha256: 8490c918bd2228946f5fb7b8f7a02de45e1c88fb109ecc086f7ea02711ee014f
context_sha256: a8878ae434c6fe7f6d7b9606cc8d212506a5908c86f72c51fcca370cd077e39c
generated_at: 2026-12-14T12:03:43.160382+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/user-purchase-hold-dialog.spec.ts

## Purpose
Vitest unit spec for the "pause checkout" form in `UserPurchaseHoldDialog.vue`. It checks that the form offers a day from tomorrow on and emits the end of that day (UTC) with a trimmed note. It also checks that the form refuses a date that is not a future day, and that cancelling emits nothing to confirm.

## Key elements
- `mountOpen()`: mounts the dialog with `modelValue: false` and `target: { id: 'u1', name: 'ada' }`. It installs the `vuetify` and `i18n` plugins and stubs `VDialog` as `<div><slot /></div>`, so the content renders whatever the open state. It then sets `modelValue: true`, which is the transition that seeds the form, and resolves to the wrapper.
- `tomorrow()`: returns `YYYY-MM-DD` for now plus 24 hours, used to compute the expected default `until`.
- `beforeEach`: calls `loadLocale('en')`, so the text assertions run against English strings.
- Tests in the `UserPurchaseHoldDialog` suite:
  - The title reads "Pause checkout for ada", and the text mentions "pay for, cancel and return".
  - Confirming without edits emits `confirm` with `{ until: '<tomorrow>T23:59:59.999Z', note: 'Please write to us.' }`. The note was typed with surrounding spaces and is trimmed.
  - A blank note is omitted from the payload, so it contains only `until`.
  - Setting the date to `2020-01-01` disables the confirm button and shows "Pick a day from tomorrow on."
  - Clicking cancel emits `cancel` once and never emits `confirm`.
- Elements are found through `data-test` hooks: `user-purchase-hold-note`, `-until`, `-confirm` and `-cancel`.

## Relationships
- Mounts `src/modules/orders/components/UserPurchaseHoldDialog.vue` directly and asserts on its `confirm` and `cancel` emits.
- Calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` once at module load, before the tests run.
- Also depends on `@/i18n` (`i18n`, `loadLocale`) and `@/ui/vuetify`.

## Notes
- The stub-`v-dialog` approach is the same one `user-access-dialog.spec.ts` uses.
- The expected `until` is built from `Date.now()` with no fake timers. A run that crosses UTC midnight between `mountOpen` and the assertion could mismatch.
