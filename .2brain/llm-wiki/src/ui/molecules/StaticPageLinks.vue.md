---
source: src/ui/molecules/StaticPageLinks.vue
source_sha256: a6e902da122336baea46f85ee769c1d479a89a1fc0165146b30d1551d0c406cc
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:29:48.527097+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/StaticPageLinks.vue

## Purpose
Renders the cross-link navigation at the bottom of every prose page (terms, privacy, legal). It lists the other pages from `STATIC_PAGES`, the same set the footer links. Keeping it in one component stops the pages from drifting on which siblings they link. A page whose route this build doesn't ship is left out, so there are no links to missing routes.

## Key elements
- **`current` prop** (`StaticPageName`): the page rendering the component. It is excluded from its own list.
- **`siblings` computed**: filters `STATIC_PAGES`, in the shared order, to names that differ from `current` and pass `router.hasRoute(staticPageRouteName(name))`.
- **Template**: a `v-divider` followed by a `<nav>` landmark labelled by `t('static-pages.related')`. It holds one `RouterLink` per sibling. Each link is titled `t('static-pages.<name>.title')` and points to `routerLinkI18n({ name: staticPageRouteName(name) })`.

## Relationships
The dependency graph lists no neighbors, so this file has no tracked interactions with other project files. Its only imports are external libraries and shared modules outside the graph. It uses `vue-i18n` for translations and `vue-router` for route lookup. The `v-divider` component is not imported in this file.

## Notes
- The route check repeats what the kernel's `linkIfRouted` does with `hasRoute`. It is inlined because `ui` may not import the kernel.
- Touch sizing: links are `min-h-11` (44 px) below the `sm` breakpoint and fall back to the text line height from `sm` up.
- If no siblings are routed, the divider and an empty `<nav>` still render.
