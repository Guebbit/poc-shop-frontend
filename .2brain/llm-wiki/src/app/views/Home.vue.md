---
source: src/app/views/Home.vue
<<<<<<< HEAD
generated_at: 2026-12-14T09:54:45.134813+00:00
=======
generated_at: 2026-12-19T06:08:20.922904+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/app/views/Home.vue

## Purpose
The Home page view. It is an empty shell that renders whatever components modules contribute to the `home` slot. With no contributions, the page shows only the layout hero (`home-page.page-title`). In development builds it also renders a development panel.

## Key elements
<<<<<<< HEAD
- **Named script block** (`export default { name: 'HomePage' }`): gives the SFC a stable `name` for devtools and `<KeepAlive>`. `<script setup>` cannot declare a name itself, so this separate block is needed.
- **`homeContributions`**: the result of `useSlot('home')` (imported from `@/kernel/slots.ts`), i.e. the components modules contribute to this page.
- **`DevelopmentPanel`**: an async component (`defineAsyncComponent`) loading `@/app/dev/DevelopmentPanel.vue` when `import.meta.env.DEV` is true, otherwise `undefined`.
- **Template**: a `<div id="home-page">` that loops over `homeContributions` with `<component :is>` (keyed by index), then renders `DevelopmentPanel` if defined.

## Relationships
- `@/app/dev/DevelopmentPanel.vue`: lazily imported via dynamic `import()` and rendered at the end of the page, only in development builds.

## Notes
- The dev-only gate uses `import.meta.env.DEV` on purpose. Vite folds it to `false` at build time, so production bundles contain neither the panel nor its chunk.
- `HAS_PSEUDO_LOCALE` (`main.ts`) is deliberately not used for the gate. `build:e2e` turns the pseudo-locale on, and that build must not include the panel.
- Contributions are keyed by array index, so the order of contributions is what identifies them.
=======
- **Named script block** (`name: 'HomePage'`): gives the SFC a stable component name for devtools and `<KeepAlive>`. It is needed alongside `<script setup>`, which cannot declare a name.
- **`homeContributions`**: the result of `useSlot('home')` (imported from `@/kernel/slots.ts`). It holds the components that modules contribute to this page.
- **`DevelopmentPanel`**: an async component (`defineAsyncComponent`) that loads `@/app/dev/DevelopmentPanel.vue` when `import.meta.env.DEV` is true. Otherwise it is `undefined`.
- **Template**: a `<div id="home-page">`. It renders each entry of `homeContributions` through `<component :is>`, keyed by index. It then renders `DevelopmentPanel` if one is defined.

## Relationships
- `@/app/dev/DevelopmentPanel.vue`: dynamically imported, and only in development. It is the only place this view references it.

## Notes
- The dev-only gate uses `import.meta.env.DEV` on purpose. Vite folds it to `false` at build time, so production bundles contain neither the panel nor its chunk.
- `HAS_PSEUDO_LOCALE` (`main.ts`) is deliberately not used for this check. `build:e2e` enables the pseudo-locale, and that build must not include the panel.
- Contributions are keyed by array index, so reordering them is not tracked by identity.
>>>>>>> core
