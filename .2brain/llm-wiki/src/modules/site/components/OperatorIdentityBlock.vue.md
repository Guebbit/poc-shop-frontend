---
source: src/modules/site/components/OperatorIdentityBlock.vue
generated_at: 2026-12-14T12:46:41.860948+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/components/OperatorIdentityBlock.vue

## Purpose
Renders the site operator's identity (legal name, address, email, and optional phone, VAT number, trade register and registration number) as a definition list. The data comes from the `operator` field of `GET /config`. It exists to meet legal disclosure requirements (e-Commerce Directive Art. 5, GDPR Art. 13(1)(a)) on the Terms, Legal notice and Privacy pages. It reads only the core config, so it works without a shop.

## Key elements
- **`operator`** (computed): `publicConfig.value?.operator`. It is `undefined` until the config has loaded.
- **`addressLine`** (computed): the operator's address on one line, from `formatAddressLine(operator.value)`, or `''` if that returns nullish.
- **`void loadConfig()`**: called at setup. It dedupes against the boot-time load, so a page opened directly can render before that request has answered. The file's comment says `loadConfig` never rejects, which is why the floating-promise lint rule is disabled on that line.
- **Template**: a `<dl data-test="operator-identity">` made of `DefinitionRow`s with labels from `t('operator-identity.*')`.
  - Always shown: legal name, address, and email (as a `mailto:` link).
  - Shown only when set: phone, VAT number, trade register, registration number.
  - The whole `<dl>` is hidden (`v-if="operator"`) until `operator` is available.

## Relationships
- **`src/modules/site/views/LegalPage.vue`** and **`src/modules/site/views/PrivacyPage.vue`**: pages that show this block. The header comment also names the Terms page.
- **`src/modules/site/index.ts`**: the site module entry, which is a graph neighbor. The file content doesn't show how the two connect.
- **`src/modules/site/tests/operator-identity-block.spec.ts`**: the spec for this component. The `data-test="operator-identity"` attribute is the likely hook.

## Notes
- It renders nothing, with no placeholder, until the config loads.
- The email, address and legal name rows are not conditional. Only the rows with a `v-if` are optional.
- The root `<dl>` carries a fixed `mb-6` margin.
- It imports `DefinitionRow` (`@/ui/molecules`), `loadConfig` and `publicConfig` (`@/infrastructure/config.ts`), `formatAddressLine` (`@/infrastructure/utils/formatters.ts`), and `vue-i18n`.
