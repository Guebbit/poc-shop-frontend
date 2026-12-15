---
source: tests/unit/ui/translation-tabs.spec.ts
source_sha256: 54646bde2ceebb2f41281190f69485372fafeda85848568d7c5c7096102dcd1f
context_sha256: 488960c50e69d6683ab7592564204292e305a0b4b1de2096accda50767224f39
generated_at: 2026-12-14T15:11:46.203271+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/translation-tabs.spec.ts

## Purpose
Vitest unit spec guarding the accessibility and behavior of `TranslationTabs.vue`. It protects against two axe violations: a focusable child inside `role="tab"` (`nested-interactive`) and a stray `<button>` inside `role="tablist"` (`aria-required-children`). The remove button must therefore stay outside `<v-tabs>`. It runs in under a second with no cluster, unlike the e2e sweep that first found the problem.

## Key elements
- `LOCALES`: two LTR locales, `en` (English) and `it` (Italiano).
- `WITH_DRAFT`: `LOCALES` plus a draft `fr` (Français, `active: false`).
- `mountTabs(activeTab)`: mounts `TranslationTabs` with open tabs `en` and `it`, fallback `en`, Vuetify and i18n plugins, and `attachTo: document.body`.
- `mountOn(modelValue)`: the same, but on `WITH_DRAFT` with open tabs `en` and `fr`.
- `auditTablist(root)`: runs `axeViolations` restricted to the `nested-interactive` and `aria-required-children` rules.
- `wrapper`: module-level `VueWrapper`, reassigned in each case.
- `beforeAll(() => loadLocale('en'))`: loads the English messages first.
- Test groups:
  - **Tablist shape:** axe reports no violations. The remove button (`[data-test=translation-tab-remove]`) sits outside `[role=tablist]` and has `aria-label` "Remove Italiano".
  - **Remove control:** it is hidden while the fallback tab is active. It emits `remove` with `['it']` when clicked on the active non-fallback tab.
  - **Tab/panel link:** each tab gets `id="translation-tab-it"` and `aria-controls="translation-panel-it"`, so a caller can pair them with its panel.
  - **Draft language:**
    - An open draft tab shows its native name and a `translation-tab-draft-fr` marker, and non-draft tabs do not get one.
    - `translation-draft-hint` text containing "Draft" appears only while the draft tab is active.
    - Axe is still clean with a draft tab active.
  - **Error count:** with `errorCounts: { en: 0, it: 2 }`, only the `it` tab gets a `translation-tab-error-badge`, showing "2".

## Relationships
- Imports `axeViolations` from `tests/support/unit/axe.ts` and calls it from `auditTablist` to run the axe audits.

## Notes
- Components are mounted with `attachTo: document.body`. The two axe rules only fire against a real layout tree, not a detached fragment.
- `wrapper.element` is cast to `Element` because of the TypeScript-ESLint `.vue` typing limitation.
- The spec has no `afterEach`. The `wrapper` comment says it is auto-unmounted after each case, and one test calls `wrapper.unmount()` mid-test.
- Several draft and error tests inline the `mount` call rather than using `mountTabs` or `mountOn`.
