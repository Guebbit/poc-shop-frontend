---
source: index.html
source_sha256: 17c2b763a5a15d566914fba0f454bfaf3dcc8edf8878744b90b5894c56837224
context_sha256: 0e9243f518a8144e774dedfea7216cb58aa0945e1ef5ce58bb346a95b6e59c91
generated_at: 2026-12-19T10:44:29.284046+00:00
model: claude-code:claude-sonnet-5-5
---

# index.html

## Purpose
The Vite HTML entry point for the Vue 3 storefront app. It provides the static page shell: head metadata, a pre-JavaScript loading splash inside `#app`, and the scripts that load runtime config and boot the app.

## Key elements
- **Metadata**: the `%APP_NAME%` placeholder is used in the `<title>` and meta description. Favicon, apple-touch-icon, manifest, mask-icon and MS tile links all point to `/favicon/`.
- **`theme-color` meta pair**: light (`#ffffff`) and dark (`#171b23`) variants chosen by media query. The comment says `useThemeColorMeta` rewrites both once the app is up, so a forced theme also reaches the browser chrome.
- **`<title>`**: only a pre-boot default. The router replaces it on each navigation (`<page> — <app name>`).
- **Inline `@layer` statement**: declares the cascade order `vuetify-core, vuetify-components, vuetify-overrides, vuetify-utilities, theme, base, components, utilities, vuetify-final`.
- **Splash**: `.app-splash` and `.app-splash__spinner` are plain CSS with no framework. They support dark mode via `prefers-color-scheme` and disable the animation under `prefers-reduced-motion`. The markup has `role="status"` and `aria-label="Loading"`. Vue replaces the `#app` content on mount.
- **`<noscript>`**: tells the user JavaScript is required.
- **`<script src="%BASE_URL%config.js">`**: loads runtime config. It must load before the app bundle.
- **`<script type="module" src="/src/main.ts">`**: the app entry.

## Relationships
- **`docker-compose.production.yml`**: the only graph neighbor. This file's comments say the runtime config script is written at every container start, so the page is meant to be served from a production container. This file doesn't reference the compose file directly, and the compose file's contents aren't shown here, so its exact role isn't documented on this page.

## Notes
- **Layer order**: a layer's position is fixed by the first rule that names it. The bundler may load a component chunk's CSS before the main stylesheet, so the inline `@layer` statement guarantees the order. The comment says it must stay equal to the statement that opens `src/styles/main.css`. Without it, Vuetify's reset could outrank its components, and the comment gives a 16px small button as the example.
- **Missing `config.js`**: in dev, tests and `vite preview`, the request falls back to this page. This causes one harmless console error, and the app reads `import.meta.env` instead.
- **`%BASE_URL%`**: the script `src` is anchored to the app base on purpose. A relative `./config.js` would resolve to `/en/products/config.js` on a cold deep link.
- **Splash colours**: they are hardcoded hex values (`#f6f7fb`/`#1d2433` light, `#0e1116`/`#e7eaf1` dark). The comment says they match the theme's `background` and `on-background` in `src/ui/vuetify/theme.ts`, so they must be kept in sync by hand.
