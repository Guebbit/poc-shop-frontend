---
source: src/modules/shop/components/ShopAccessibilityStatement.vue
source_sha256: bdeb322f7402c8a32151849cb3b91d8d38aa0c6c83659cb5d82dd4edb6f00017
context_sha256: 0edfd6064b1e50d0b53d994d4f926360bb3c6b93f322e68033775561d3fdb183
generated_at: 2026-12-14T12:43:09.825924+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/components/ShopAccessibilityStatement.vue

## Purpose
A Vue single-file component that renders the accessibility-statement section of the terms page. It describes what the operator's statement must cover (EAA Annex V) and notes the microenterprise exemption. It is contributed to the `terms-sections` slot as one list item, so a build without the `shop` module shows none of it. The text is the module's own locale keys, so the component describes the requirement and does not contain a statement itself.

## Key elements
- **`<script setup lang="ts">`**: gets `t`, `tm` and `rt` from `useI18n()`. The destructuring is vue-i18n's documented pattern, and an ESLint `unbound-method` rule is disabled for it.
- **`items`** (computed): calls `staticPageParagraphs(tm, rt, 'terms-accessibility.items')` to get the list of lines the operator's statement must cover.
- **Template**: renders an `<li id="terms-accessibility" data-test="terms-accessibility">` with these children:
  - an `<h2>` using `terms-accessibility.title`
  - an intro paragraph using `terms-accessibility.intro`
  - a bold checklist heading using `terms-accessibility.checklist-title`
  - a `<ul>` that loops over `items`, keyed by index
  - a closing paragraph using `terms-accessibility.exemption`

## Relationships
- **`src/modules/shop/static-page-paragraphs.ts`**: provides `staticPageParagraphs`, which turns the translation message list into the strings shown in the bullet list.
- **`src/modules/shop/tests/shop-accessibility-statement.spec.ts`**: the spec for this component. The `data-test="terms-accessibility"` attribute is the likely hook for it.

## Notes
- The root element is an `<li>`, so the component has to be rendered inside a list. The `terms-sections` slot provides that.
- The `id="terms-accessibility"` attribute can serve as an anchor target on the terms page.
- List items use the array index as the key, which is fine because the list is static translated content.
