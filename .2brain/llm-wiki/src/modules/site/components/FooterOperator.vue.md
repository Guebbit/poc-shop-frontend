---
source: src/modules/site/components/FooterOperator.vue
generated_at: 2026-12-14T12:46:30.510398+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/components/FooterOperator.vue

## Purpose
Renders the footer's operator line shown on every page: "© legal name · VAT number", or just the legal name when the operator has no VAT number. It exists to satisfy legal disclosure requirements (e-Commerce Directive Art. 5, and Italy's expectation that the VAT number be visible). The data comes from the public config (`GET /config`, `operator`). It is contributed to the shell's `app-footer` slot.

## Key elements
- `<script setup>` component with no props or emits.
- `t` (from `useI18n`): translates the line.
- `loadConfig()`: called on setup, fire-and-forget (`void`). It dedupes against the boot-time config load, so a page opened directly still triggers or joins the load. The ESLint floating-promise rule is disabled for it because `loadConfig` never rejects: it logs and leaves the config empty.
- `operatorLine` (computed): picks the i18n key `footer.operator` (with `legalName` and `vatNumber`) when `operator.vatNumber` is set. Otherwise it uses `footer.operator-no-vat` (with `legalName`, falling back to `''`).
- Template: a `<p data-test="footer-operator">` with classes `w-full text-center opacity-80`. It is rendered only when `publicConfig?.operator` exists.

## Relationships
- `src/modules/site/index.ts`: the site module's entry point. Per the file's doc comment, this component is contributed to the shell's `app-footer` slot.
- `src/modules/site/tests/footer-operator.spec.ts`: the spec for this component. The `data-test="footer-operator"` hook is the likely selector for it.

## Notes
- It renders nothing until the config has loaded, and nothing while `operator` is unset, so there is no placeholder or flash of empty text.
- The "©" and "·" separators are not in this file. They come from the `footer.operator` and `footer.operator-no-vat` translation strings.
- Config comes from `publicConfig` and `loadConfig` in `@/infrastructure/config.ts`.
