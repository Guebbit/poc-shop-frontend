---
source: src/ui/molecules/TourButton.vue
generated_at: 2026-12-14T13:30:04.363726+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/TourButton.vue

## Purpose
A small "?" help button that a page with a guided tour displays. It contains no tour logic. Clicking it adds `?tour=<id>` to the current route's query, the same entry point the account menu and docs links use. The app shell's `AppTourHost` then opens the tour. The button is hidden when the deployment has tours turned off.

## Key elements
- **`tour` prop** (required string): the catalogue id of the tour the page offers.
- **`enabled`**: the result of `readToursEnabled()` from `src/infrastructure/runtime-config.ts`. It is read once at setup and gates the button with `v-if`.
- **`open()`**: calls `router.push({ query: { ...route.query, tour: props.tour } })`. Existing query values are kept.
- **Template**: a text-variant, small `v-btn` with a `CircleHelp` icon (lucide, 18px, `aria-hidden`) and a label from i18n `tours.button-text`. Its `aria-label` is `tours.button-label`, and its `data-test` is `tour-<tour>`.

## Relationships
- The dependency graph lists no neighbors.
- `src/infrastructure/runtime-config.ts` is imported directly and supplies `readToursEnabled()`, which decides whether the button renders.
- `AppTourHost` (app shell, not an explicit import): reacts to the `tour` query parameter this component sets.
- `vue-router`, `vue-i18n` and `lucide-vue-next`: provide navigation, translations and the icon.

## Notes
- The `router.push` promise is deliberately not awaited, and the file disables the floating-promises lint rule on that line. The comment says failed navigations are reported through `router.onError` (`src/app/router/index.ts`).
- `enabled` is not reactive. It is evaluated once per component instance.
