---
source: index.html
source_sha256: 17c2b763a5a15d566914fba0f454bfaf3dcc8edf8878744b90b5894c56837224
context_sha256: 439dca0ad990d1c41f695c95c2ed4d7b0f0ccd11afd43c9d564ddf2f81103bb2
generated_at: 2026-12-14T09:24:35.809237+00:00
model: claude-code:claude-sonnet-5-5
---

# index.html

## Purpose
The HTML entry point for a Vue 3 storefront boilerplate (products, cart, orders, account). It provides the page shell, a pre-JavaScript loading splash, theme-colour and favicon metadata, and loads the runtime config script and the app bundle (`src/main.ts`).

## Key elements
- **Placeholders**: `%APP_NAME%` (meta description and `<title>`) and `%BASE_URL%` (the `config.js` path) are substituted at build or serve time. The substitution mechanism is not shown in this file.
- **`<title>`**: only the pre-boot default. Per the comment, the router replaces it on every navigation with `<page> — <app name>`.
- **Favicon and manifest links**: apple-touch-icon, 32px and 16px PNGs, `site.webmanifest`, Safari mask-icon (`#ff9800`), `favicon.ico`, and the MS tile config (`browserconfig.xml`), all under `/favicon/`.
- **`theme-color` meta pair**: light (`#ffffff`) and dark (`#171b23`) variants selected by `prefers-color-scheme`. They cover first paint and the `system` theme. Per the comment, `useThemeColorMeta` rewrites both once the app is up.
- **Inline `@layer` statement**: declares the cascade order `vuetify-core, vuetify-components, vuetify-overrides, vuetify-utilities, theme, base, components, utilities, vuetify-final`.
- **Splash CSS**: `.app-splash` (centered flex, `100dvh`) and `.app-splash__spinner` (CSS spinner, `app-splash-spin` keyframes). It has dark-mode colours via `prefers-color-scheme` and disables the animation under `prefers-reduced-motion`.
- **`<noscript>`**: tells users the app needs JavaScript.
- **`<div id="app">`**: the Vue mount point. It contains the splash (`role="status"`, `aria-label="Loading"`), which Vue replaces on mount.
- **`<script src="%BASE_URL%config.js">`**: classic script that loads runtime config. It comes before the module script.
- **`<script type="module" src="/src/main.ts">`**: the app bootstrap.

## Relationships
- **`docker-compose.production.yml`**: the page's comments say the runtime config script is written fresh at every container start. This ties the page to the containerised production deployment that this compose file defines. The HTML does not reference the compose file directly.
- **`DESIGN.md`**: the splash colours are stated to match the app theme's `background` and `on-background` colours, and the `theme-color` values correspond to the `surface` colour. The HTML does not reference DESIGN.md directly.

## Notes
- **Keep the `@layer` order in sync with the app's main stylesheet.** The comment says the same statement opens that stylesheet. A layer's position is fixed by the first rule that names it, and the bundler may load component chunk CSS first. If the orders differ, Vuetify's reset can outrank its components (for example, a small button rendered at 16px).
- **The runtime config script is absent in dev, unit tests and `vite preview`.** The request falls back to this page, which produces one harmless console error. The app then reads `import.meta.env` instead, per the comment. The script must load before the app bundle.
- **`%BASE_URL%` is used instead of `./config.js`.** A relative path would resolve to `/en/products/config.js` on a cold deep link.
- **The splash uses plain CSS with hardcoded colours.** Vuetify and Tailwind are still loading at that point. Its colours are not driven by the app theme at runtime.
