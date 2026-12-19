---
source: src/ui/molecules/StaticPageLinks.vue
source_sha256: a6e902da122336baea46f85ee769c1d479a89a1fc0165146b30d1551d0c406cc
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:57:08.432953+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/StaticPageLinks.vue

## Purpose
Renders the cross-links shown at the bottom of every prose page (terms, privacy, legal). It lists the other pages in `STATIC_PAGES`, the same set the footer links. Keeping it as one component stops the pages from drifting on which siblings they link. A page whose route isn't registered in this build is left out instead of linking to a missing route.

## Key elements
- **`current` prop** (`StaticPageName`): the page rendering the links. It is excluded from its own list.
- **`siblings` computed**: filters `STATIC_PAGES` to names that differ from `current` and pass `router.hasRoute(staticPageRouteName(name))`. The result keeps the shared order.
- **Template**: a `v-divider` followed by a `<nav>` labelled with `static-pages.related`. It holds one `RouterLink` per sibling, titled with `static-pages.<name>.title`. Each link's target is `routerLinkI18n({ name: staticPageRouteName(name) })`.

## Relationships
No graph neighbors are listed, so no in-repo interactions are documented here. The file's only external dependencies, taken from its imports, are `vue`, `vue-i18n` (`useI18n` for the link titles and the nav's aria-label) and `vue-router` (`useRouter` for `hasRoute`, and `RouterLink`).

## Notes
- It applies the same `hasRoute` check as the kernel's `linkIfRouted` but does not import it, because `ui` may not import the kernel.
- Links are `min-h-11` (44 px) below the `sm` breakpoint for touch targets. From `sm` up they are plain text-line height.
- The divider and nav are two root nodes, so the component has a multi-root template.
