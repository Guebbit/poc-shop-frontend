---
source: src/modules/site/components/FooterOperator.vue
source_sha256: a1d1d2289c8744e65302da6277564c2dc45e6761c6e473d408082a487d2ad9d0
context_sha256: 54253aeafa1fc4ec9d6846805f7c7af4a8a1b9e80b2ae2367d0cba258a52150a
generated_at: 2026-12-19T11:44:31.470188+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/components/FooterOperator.vue

## Purpose
Renders the footer's operator line on every page: "© legal name · VAT number", or just the legal name when the operator has no VAT number. It exists for legal reasons (e-Commerce Directive Art. 5, and Italy's requirement that the VAT number be visible). It is contributed to the shell's `app-footer` slot.

## Key elements
- `loadConfig()`: imported from `src/infrastructure/config.ts` and called on setup so the config gets requested. It dedupes against the boot-time load, because a page opened directly may render before that request has answered. The code treats it as never rejecting, so the promise is deliberately not awaited (`void`, with an ESLint disable comment).
- `publicConfig`: the shared config ref, also from `src/infrastructure/config.ts`. Its `operator` field comes from `GET /config`.
- `operatorLine`: a computed string.
  - With `operator.vatNumber`, it uses the i18n key `footer.operator` with `legalName` and `vatNumber`.
  - Without one, it uses `footer.operator-no-vat` with `legalName` only.
- Template: a `<p data-test="footer-operator">` with classes `w-full text-center opacity-80`. It renders only when `publicConfig?.operator` is set.

## Relationships
- `src/modules/site/index.ts`: the site module. Per the file's doc comment, this component is contributed to the shell's `app-footer` slot. The registration itself is not shown here.
- `src/modules/site/tests/footer-operator.spec.ts`: the spec for this component. It can target the `data-test="footer-operator"` hook.

## Notes
- Nothing is drawn until the config has loaded, or while no operator is configured, so the footer has no placeholder or flash of empty text.
- The "©" and "·" separators are not in this file. They presumably live in the translation strings.
