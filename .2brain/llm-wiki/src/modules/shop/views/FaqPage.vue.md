---
source: src/modules/shop/views/FaqPage.vue
source_sha256: e2154fcaa25f2b68c73f25f59193fb03f47e3ff00c3edbd259a902fde6d86d11
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:46:07.217053+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/views/FaqPage.vue

## Purpose
The shop's FAQ page. It shows questions grouped by topic, each topic as a heading over an accordion of expansion panels. It ends with a "still stuck?" contact call-to-action, shown only when the build includes a `Contact` route.

## Key elements
- **Named script block**: a plain `<script>` block exports `name: 'FaqPage'`. This gives the component a stable name for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **`TOPICS`**: the topic keys in display order: `shopping`, `orders`, `account`, `demo`. Only the keys and their order live in this file. All copy comes from the i18n dictionary under `static-pages.faq.topics.<topic>`.
- **`FaqEntry`**: the interface for one rendered `{ question, answer }` pair.
- **`entriesOf(topic)`**: reads `static-pages.faq.topics.<topic>.entries` with `tm()`. It returns `[]` if the result isn't an array, since `tm` returns `{}` for a missing path. Otherwise it maps each `{ q, a }` item through `rt()`.
- **`topics`** (computed): builds `{ key, title, entries }` for each topic and drops topics with no entries. It recomputes when the locale changes.
- **`hasContact`** (computed): `router.hasRoute('Contact')`.
- **Template**:
  - Renders the `static-pages.faq.intro` paragraph.
  - Renders one `<section>` per topic, with a `v-expansion-panels` accordion of `v-expansion-panel` items. The question is the panel title and the answer is its text.
  - Renders a `v-card` contact CTA with a `MessageSquare` icon and a button linking to `routerLinkI18n({ name: 'Contact' })`.
  - Renders `<StaticPageLinks current="faq" />` at the bottom.
- **Test hooks**: `data-test` attributes `faq-topic-<key>`, `faq-entries` and `faq-contact`. The root element id is `static-page-faq`.

## Relationships
- The file has no graph neighbors.
- It depends on external libraries: `vue-i18n` supplies `t`, `tm` and `rt`, `vue-router` supplies `useRouter`, and `lucide-vue-next` supplies the icon.
- The page expects a router route named `Contact`. Its presence is checked at runtime and is not imported.

## Notes
- The `eslint-disable` for `unbound-method` covers destructuring `t`, `tm` and `rt` from `useI18n()`. Per the comment, this is vue-i18n's documented usage.
- To add a topic, add its key to `TOPICS` and add the matching dictionary entries. A topic with no entries is silently omitted.
- The contact CTA is tied to the route's existence, so builds without the tasks module render no CTA.
