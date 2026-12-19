---
source: src/ui/molecules/TourButton.vue
generated_at: 2026-12-19T11:57:17.169693+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/TourButton.vue

## Purpose
The "?" help button that a page with a guided tour displays. It contains no tour logic. Clicking it adds `?tour=<id>` to the current route's query. The app shell's `AppTourHost` handles that query, as do the account menu and docs links. The button is hidden when the deployment has tours turned off.

## Key elements
- **Prop `tour: string`**: the catalogue id of the tour this page offers.
- **`enabled`**: the result of `readToursEnabled()`, read once when the component is set up. It gates rendering through `v-if`.
- **`open()`**: calls `router.push({ query: { ...route.query, tour: props.tour } })`. Existing query values are kept, and the call does not await the navigation.
- **Template**: a small text-variant `v-btn` with a `CircleHelp` icon (lucide, size 18, `aria-hidden`) and the label `t('tours.button-text')`. Its `aria-label` is `t('tours.button-label')`, and its `data-test` is `tour-<tour>`.

## Relationships
- **`AppTourHost`** (app shell, not imported here): picks up the `tour` query parameter and starts the tour. This is the only link to it, and it goes through the URL.
- **`@/infrastructure/runtime-config.ts`, vue-router, vue-i18n, lucide-vue-next**: imported dependencies. `readToursEnabled` decides whether the button renders, and the others provide navigation, label translation and the icon. This file has no graph neighbors.

## Notes
- The `no-floating-promises` ESLint rule is disabled on `open`. Per the inline comment, vue-router reports failed navigations through `router.onError` (`src/app/router/index.ts`).
- `enabled` is not reactive. It is evaluated once per component instance.
- The i18n keys `tours.button-label` and `tours.button-text` must exist in the locale files.
