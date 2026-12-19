---
source: src/modules/site/components/OperatorIdentityBlock.vue
source_sha256: e2471c0dc8177d3f53fe1838d3d607bec1b6fad7e5229e410276f47c5edb6f9d
context_sha256: 4302c3793d927d0562a552e88268ca0bedbc36446ae7cc91bb5a362bae6fc8d5
generated_at: 2026-12-19T11:44:41.009369+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/components/OperatorIdentityBlock.vue

## Purpose
Displays the site operator's identity (legal name, address, email, and optional phone, VAT number, trade register and registration number) as a `<dl>` block. The operator data comes from `GET /config` (`operator`). The file's header comment says this satisfies e-Commerce Directive Art. 5 and GDPR Art. 13(1)(a), and that the block appears on the Terms, Legal notice and Privacy pages. It reads the core config, so it works without a shop.

## Key elements
- **`operator`** (computed): `publicConfig.value?.operator`. It is `undefined` until the config has loaded.
- **`addressLine`** (computed): the operator address on one line, built with `formatAddressLine(operator.value)`. It falls back to `''`.
- **`void loadConfig()`**: called at setup. The comment says it dedupes against the boot-time load, because a page opened directly may render before that request answers. An eslint-disable comment notes that `loadConfig` never rejects (it logs and leaves the config empty).
- **Template**: a `<dl data-test="operator-identity">` with one `DefinitionRow` per field. Legal name, address and email are always shown. The email is a `mailto:` link. Phone, VAT number, trade register and registration number render only when set.
- **Labels**: `t('operator-identity.*')` keys from `useI18n`.

## Relationships
- `src/modules/site/views/LegalPage.vue` and `src/modules/site/views/PrivacyPage.vue` are the pages that embed this component, per the file's header comment.
- `src/modules/site/tests/operator-identity-block.spec.ts` tests the component, and the `data-test="operator-identity"` hook is there for tests.
- `src/modules/site/index.ts` is a neighbor in the module graph.

## Notes
- Renders nothing while the config is unloaded (`v-if="operator"`), so there is no loading placeholder.
- The component has no props and no emits. All of its data comes from the shared `publicConfig`.
