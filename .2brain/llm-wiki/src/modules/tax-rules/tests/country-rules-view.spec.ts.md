---
source: src/modules/tax-rules/tests/country-rules-view.spec.ts
source_sha256: de612b938cc258b97c6033ed2fe3edaa2e07a67db08133bb13d4185c44195159
context_sha256: 2db0092ba2d1c6c1d19d2ad3e591e6e3c64f0aae016ce5272199fb3368a952a6
generated_at: 2026-12-19T11:51:27.679143+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/tests/country-rules-view.spec.ts

## Purpose
Vitest + Vue Test Utils spec for the `TaxCountryRules` page. It checks that country settings and exemption reasons are shown read-only. It also checks that the add forms appear only for accounts allowed to create a rule, and that each submit sends the request payload the API contract expects.

## Key elements
- **`SETTING` / `REASON` / `META`**: fixtures for one country setting (with a stamp: threshold `77.47`, amount `2.00`, Natura code `N4`), one exemption reason (`export_eu`, `N3.1`, `Art. 8`, no VATEX code), and a single-page pagination meta.
- **`signIn(abilities)`**: calls `signInForTest()`, sets an `admin` viewer on the session store, and sets tenant abilities via `setAbilities({ tenant, platform: [] })`.
- **`mountPage()`**: mounts `TaxCountryRules` with the Vuetify and i18n plugins, then awaits `flushPromises` so the two list reads settle.
- **`vi.mock('@api')`**: keeps the real module but replaces `listCountrySettings`, `listExemptionReasons`, `createCountrySetting` and `createExemptionReason` with mocks.
- **`beforeEach`**: clears mocks, creates a fresh Pinia, sets the mock resolved values, and loads the `en` locale.
- **Tests**:
  - Lists a setting with its categories (`S — standard, E — exempt`) and stamp (`2.00 from 77.47`), and a reason with its key, Natura code and legal reference.
  - Shows no setting or reason form to an account that only has `read TaxRule`.
  - With `create TaxRule`, submitting a setting with empty stamp fields calls `createCountrySetting` with only `allowedCategories` and `validFrom`.
  - Submitting a setting with stamp fields sends `stamp: { threshold, amount, naturaCodes }`. The codes input `N4, N2.2` is split on commas into `['N4', 'N2.2']`.
  - Submitting a reason with an empty VATEX code calls `createExemptionReason` without that field.

## Relationships
- **`src/modules/tax-rules/views/TaxCountryRules.vue`**: the component under test. The tests find its elements through `data-test` selectors such as `setting-row`, `reason-form` and `setting-stamp-codes`.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at module load, before the mock and the component are used.
- **`tests/support/unit/fake-session.ts`**: `signInForTest()` is used inside `signIn` to set up a signed-in session.

## Notes
- The tests assert on English text, so the `en` locale must be loaded in `beforeEach`.
- The submit tests use `validFrom: '2999-01-01'`, a far-future date.
- The tests chain promises (`.then`) and return them instead of using `async/await`.
