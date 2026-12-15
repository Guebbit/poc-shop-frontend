---
source: src/modules/shop/views/AboutPage.vue
source_sha256: 7c9aea82218a7555f5f9bcb828afe617630e4882ef20bd8d60e42df9aecf184a
context_sha256: 942d570177557f9d271c4ec6e42061cf0dc3e792012433db97a771459221ce83
generated_at: 2026-12-14T12:45:54.300660+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/views/AboutPage.vue

## Purpose
The storefront's About page. The component holds the page structure: an intro, a "what you can try" feature grid, an "under the hood" stack list, and a "take it for a spin" walkthrough with call-to-action buttons. All visible text comes from the i18n dictionary under `static-pages.about.*`.

## Key elements
- **Named script block**: a plain `<script>` that exports `name: 'AboutPage'`. `<script setup>` can't declare a name, so this block gives the component one for devtools and `<KeepAlive>`.
- **`FEATURES`**: a list of `{ key, icon }` entries (catalogue, wishlist, cart, orders, account, contact, languages, theme). Each icon is a `lucide-vue-next` component. Titles and text are read from `static-pages.about.features.<key>.title` and `.text`.
- **`STACK`**: the keys `frontend`, `api`, `contract`, `realtime`, `quality` and `observability`. They are rendered as a `<dl>` using `static-pages.about.stack.<key>.title` and `.text`.
- **`intro`** and **`steps`**: computed paragraph lists. They come from `staticPageParagraphs(tm, rt, ...)` with the dictionary keys `static-pages.about.intro` and `static-pages.about.try.steps`. The steps render as an ordered list.
- **`hasProductsList`** and **`hasSignUp`**: computed values from `router.hasRoute('ProductsList')` and `router.hasRoute('Signup')`. They decide whether the first two CTAs appear.
- **Template sections**: an intro card with a tagline, then sections marked `data-test="about-features"`, `"about-stack"` and `"about-try"`. A `<StaticPageLinks current="about" />` block closes the page. The root element is `#static-page-about`.

## Relationships
- **`src/modules/shop/static-page-paragraphs.ts`**: `staticPageParagraphs` turns the raw `tm`/`rt` message lists from vue-i18n into the paragraph arrays for `intro` and `steps`.

## Notes
- The feature and stack keys live in this file because icons are not translatable. The dictionary must contain a matching entry for every key, or the page will show missing translations.
- The Products and Sign-up CTAs are guarded by `router.hasRoute`, so the page still works in builds without those modules. The FAQ CTA is not guarded.
- The `<dl>` uses an arbitrary grid-column class. An ESLint disable comment explains that it is used on this page only.
- `t`, `tm` and `rt` are destructured from `useI18n()` with an ESLint disable for `unbound-method`. The comment says this is vue-i18n's documented usage.
