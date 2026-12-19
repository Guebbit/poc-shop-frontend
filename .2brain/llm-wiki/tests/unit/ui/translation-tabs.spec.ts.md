---
source: tests/unit/ui/translation-tabs.spec.ts
source_sha256: 54646bde2ceebb2f41281190f69485372fafeda85848568d7c5c7096102dcd1f
context_sha256: 488960c50e69d6683ab7592564204292e305a0b4b1de2096accda50767224f39
generated_at: 2026-12-19T12:33:59.624298+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/translation-tabs.spec.ts

## Purpose
Vitest unit spec for the `TranslationTabs.vue` organism. It guards the tab bar's accessibility shape. A `role="tab"` can't contain a focusable child (`nested-interactive`), and a `<button>` sibling inside `role="tablist"` breaks `aria-required-children`. The component avoids both by keeping the remove button outside `<v-tabs>`. The spec runs in under a second with no cluster, unlike the e2e sweep that first found the problem.

## Key elements
- `LOCALES`: two left-to-right locales, `en` (English) and `it` (Italiano).
- `WITH_DRAFT`: `LOCALES` plus a draft language, `fr` (Français, `active: false`).
- `mountTabs(activeTab)`: mounts `TranslationTabs` with open tabs `en` and `it`, fallback `en`, and the Vuetify and i18n plugins. It attaches to `document.body` because the axe rules only fire against a real layout tree.
- `mountOn(modelValue)`: the same mount, but on `WITH_DRAFT` with open tabs `en` and `fr`.
- `auditTablist(root)`: calls `axeViolations` restricted to the `nested-interactive` and `aria-required-children` rules.
- `wrapper`: a module-level `VueWrapper`, "auto-unmounted after each case" according to its comment. No unmount hook appears in this file.
- `beforeAll(() => loadLocale('en'))`: loads the English messages first.

Test groups:
- **Tablist shape:** axe reports no violations. The remove button (`translation-tab-remove`) sits outside `[role=tablist]` and has `aria-label` "Remove Italiano".
- **Remove control:** it is hidden while the fallback tab is active. It emits `remove` with `['it']` for an active non-fallback tab.
- **Tab/panel link:** each tab has `id="translation-tab-it"` and `aria-controls="translation-panel-it"`, so a caller can pair it with its own panel.
- **Draft language:**
  - An open draft tab shows its native name and a `translation-tab-draft-fr` marker. The fallback tab has no such marker.
  - A `translation-draft-hint` containing "Draft" appears only while the draft tab is active.
  - axe stays clean with a draft tab active.
- **Error count:** `errorCounts` of `{ en: 0, it: 2 }` yields exactly one `translation-tab-error-badge`, on the `it` tab and showing "2".

## Relationships
- `tests/support/unit/axe.ts` provides `axeViolations(root, options)`, which `auditTablist` wraps to run scoped axe audits.

## Notes
- Elements are located through `data-test` attributes.
- `wrapper.element` is cast to `Element` because of TypeScript-ESLint's unresolved `.vue` SFC typing.
- Because mounts attach to `document.body`, the `wrapper` comment says cleanup happens automatically after each case. No hook in this file does that, so it may be configured elsewhere, for example in a global test setup.
- The draft-hint test calls `wrapper.unmount()` itself before remounting.
