---
source: src/App.vue
source_sha256: 522d351f8c1d13673caae25a1a69a7808447c7d4d0ad493e9991135b5d0cf65c
context_sha256: abb71054f434ec63e243114daee6daa2fe451a54f857dc281506d4611d1ec689
generated_at: 2026-12-14T09:49:13.756310+00:00
model: claude-code:claude-sonnet-5-5
---

# src/App.vue

## Purpose
The root Vue component and deliberately minimal composition root. It renders the active route and a screen-reader live region that announces page changes, and it keeps the browser's address-bar colour in step with the theme. Domain-specific state does not belong here.

## Key elements
- `<RouterView />`: renders the current route's page.
- Route announcer `<p>`: a visually hidden (`sr-only`) element with `role="status"`, `aria-live="polite"` and `aria-atomic="true"`. It displays `routeAnnouncement`, and its test hook is `data-test="route-announcer"`.
- `routeAnnouncement`: imported from `src/app/router/announcer.ts`. The router writes the new page's title into it after each navigation.
- `useThemeColorMeta()`: imported from `src/ui/composables/use-theme-color-meta.ts` and called once in `<script setup>`. It syncs the browser's theme colour with the app theme.

## Relationships
- `src/main.ts`: installs everything the app needs (pinia, router, i18n, vuetify), and `App.vue` is the component it mounts.
- `vue-router`: supplies `RouterView`.

## Notes
- Keep this file nearly empty. According to its doc comment, state placed here outlives the folder it came from in derived projects.
- The announcer sits outside every layout on purpose. It has to exist before the first page mounts and survive page swaps, because a live region that is re-created with the page is never read aloud.
