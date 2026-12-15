---
source: src/modules/shop/components/ShopLanding.vue
source_sha256: 67a6bd1ae4d48e17f0bedc0599d23f719293ad049e1eec783fb1edd8c0789aa1
context_sha256: 315de0318bc9b2de353004bccdea8c9d47155410360a546deba946b3ae0468ba
generated_at: 2026-12-14T12:43:22.016723+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/components/ShopLanding.vue

## Purpose
The storefront landing component, contributed to the Home page's `home` slot. It renders a static hero card and a translated grid of three featured showcase cards. The call-to-action link to the products list is shown only if that route exists, so the landing still renders when the products module is disabled.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'ShopLanding'`. This gives the component a stable name for devtools and `<KeepAlive>`, because `<script setup>` cannot declare one.
- **`t`** (from `useI18n`): translates all page copy under the `shop-landing.*` keys.
- **`router`** (from `useRouter`): used only to check whether a route exists.
- **`hasProductsList`**: a computed that returns `router.hasRoute('ProductsList')`. It gates the "browse products" button.
- **`featuredProducts`**: a computed array of three entries, each with `title`, `description`, `accent` (`primary`, `secondary` or `tertiary`, typed as `ThemeAccent`) and a lucide `icon` (`Package`, `Tag`, `Star`). Because it is computed, it re-translates when the locale changes.
- **Template**:
  - The root element has `data-test="shop-landing"`.
  - The hero is a `v-card` with a title, a description and the conditional `v-btn`. The button links via `routerLinkI18n({ name: 'ProductsList' })` and shows an `ArrowRight` icon.
  - The featured section renders one `CardInfo` per entry, with the icon in its `#icon` slot.
- **Scoped style**: sets `--glow-*` CSS variables on `.hero-card`, using the theme's primary and secondary colors. They configure the `.surface-glow` class defined in `main.css`.

## Relationships
- `src/modules/shop/index.ts` and `src/modules/shop/module.ts` are the shop module's entry points. This component is the landing that the module contributes to the Home `home` slot.
- `src/modules/shop/tests/shop-landing.spec.ts` is the spec for this component. The `data-test="shop-landing"` hook on the root element is available to it.
- It links to the `ProductsList` route, which is owned by a different module, but only through the `hasRoute` check.

## Notes
- The route name is a plain string, so neither the compiler nor the type-checker can tell when the products module has been removed from `src/modules.ts`. The `hasRoute` guard stops the page from showing a button that goes nowhere.
- The featured card `:key` is the translated title, so it changes with the locale.
