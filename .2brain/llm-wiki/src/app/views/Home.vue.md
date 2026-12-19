---
source: src/app/views/Home.vue
generated_at: 2026-12-19T11:00:44.894621+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/views/Home.vue

## Purpose
The Home page view. It is an empty shell that renders whatever components modules contribute to the `home` slot. With no contributions, the page shows only the layout hero (`home-page.page-title`). In development builds it also renders a development panel.

## Key elements
- **Named script block** (`name: 'HomePage'`): gives the SFC a stable component name for devtools and `<KeepAlive>`. `<script setup>` can't declare a name itself, so this separate block is needed.
- **`homeContributions`**: the result of `useSlot('home')` (imported from `@/kernel/slots.ts`). It holds the components modules contribute to this page.
- **`DevelopmentPanel`**: an async component loaded from `@/app/dev/DevelopmentPanel.vue` when `import.meta.env.DEV` is true. Otherwise it is `undefined`.
- **Template**: a `<div id="home-page">`. It renders each contribution with `<component :is>`, keyed by index, then the development panel if one is defined.

## Relationships
- `@/app/dev/DevelopmentPanel.vue`: lazily imported through `defineAsyncComponent` and rendered after the slot contributions. This happens only in development.

## Notes
- The panel gate is deliberately `import.meta.env.DEV` alone. Vite folds it to `false` at build time, so production bundles contain neither the panel nor its chunk.
- `HAS_PSEUDO_LOCALE` (from `main.ts`) is deliberately not used for the gate. `build:e2e` enables the pseudo-locale, and that build must not include the panel.
- Contributions are keyed by array index, not by a stable id.
