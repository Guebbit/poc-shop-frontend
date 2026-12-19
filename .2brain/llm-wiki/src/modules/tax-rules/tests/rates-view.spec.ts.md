---
source: src/modules/tax-rules/tests/rates-view.spec.ts
source_sha256: 602036eebd531e021287d4b871075dc181bf98ff4edd38afd789f66c0ae93b9c
context_sha256: 9a2dece6f326d728081cc400d73bfb08f7e459b5028e02a9a1f7def625371dc5
generated_at: 2026-12-19T11:51:47.343506+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/tests/rates-view.spec.ts

## Purpose
Vitest unit spec for the `TaxRates` page. It checks three behaviors: the page lists every server entry read-only with its rate shown as a percentage, the add form appears only for accounts allowed to create a rule, and submitting sends the rate as a fraction with the typed day.

## Key elements
- **`NEWEST` / `ITEMS`**: fixture `TaxRate` entries. `NEWEST` is `r2`, 24%, valid from `2999-01-01`. `ITEMS` lists `NEWEST` first, then `r1` (22%, valid from `2020-01-01`, created by `system`).
- **`vi.mock('@api', ...)`**: keeps the real module but replaces `listTaxRates` and `createTaxRate` with mocks.
- **`V_SELECT_STUB`**: replaces Vuetify's `v-select` with a native `<select>`, so `setValue` can fill the class field. The form's schema and request still run for real.
- **`signIn(abilities)`**: calls `signInForTest()`, sets an `admin` viewer on the session store, and applies the given tenant abilities with `setAbilities`.
- **`mountPage()`**: mounts `TaxRates` with the `vuetify` and `i18n` plugins and the stub, then waits for `flushPromises`.
- **`beforeEach`**: clears mocks, creates a fresh Pinia, makes `listTaxRates` return `ITEMS` with page meta, makes `createTaxRate` return `NEWEST`, and loads the `en` locale.
- **Tests**:
  - Lists two `[data-test=list-row]` rows. The first contains `24%`. The second contains `22%` and `system`.
  - Shows no `[data-test=rate-form]` when the account only has `read TaxRule`.
  - With `read` and `create` on `TaxRule`, entering class `reduced`, percent `7.5` and date `2999-02-01` calls `createTaxRate` with `{ taxClass: 'reduced', rate: 0.075, validFrom: '2999-02-01' }`. It then expects `listTaxRates` to have been called twice, so the list is re-read.
  - A `validFrom` of `2000-01-01` (before today) is not sent: `createTaxRate` is never called.

## Relationships
- **`src/modules/tax-rules/views/TaxRates.vue`**: the component under test. The spec relies on its `data-test` hooks: `list-row`, `rate-form`, `rate-class`, `rate-percent`, `rate-valid-from`.
- **`tests/support/unit/fake-session.ts`**: provides `signInForTest()`, which `signIn` calls before setting the viewer and abilities.
- **`tests/support/unit/wire-modules.ts`**: provides `wireModulesIntoCore()`, which the spec calls once at module load, before the tests run.

## Notes
- Authorization is driven only by the abilities passed to `signIn`, as `[action, subject]` pairs such as `['create', 'TaxRule']`.
- The percent-to-fraction check expects `7.5` to become `0.075`.
- The fixtures use a far-future date (`2999`) so the "not before today" rule is not tripped by valid input.
