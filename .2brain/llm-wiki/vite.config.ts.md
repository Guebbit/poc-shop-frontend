---
source: vite.config.ts
source_sha256: 1259415ba63ca7b175a16329ee9e2448002c794707f6cb6d1721d5c771147916
context_sha256: 927f3f003f8845989a52d4fe44c7ba3f9566b278d1bdece494e8343ee10be4fd
generated_at: 2026-12-14T15:14:48.607655+00:00
model: claude-code:claude-sonnet-5-5
---

# vite.config.ts

## Purpose
Vite configuration for the Vue 3 front-end app. It exports a mode-aware config (via `defineConfig(({ mode }) => ...)`) that sets the base URL, dev server behavior, plugins, path aliases, and production build/chunking options.

## Key elements
- **`packageVersion`**: reads `version` from `package.json` with `readFileSync`, avoiding `resolveJsonModule`. It is exposed to app code as the global `__APP_VERSION__` through `define`.
- **`base`**: taken from `VITE_APP_BASE_URL`, defaulting to `/`. Read with `loadEnv`.
- **`server`**:
  - `port` comes from `VITE_APP_PORT` (default `8080`), so the compose port publish and the dev server agree.
  - `strictPort: true` makes Vite fail instead of hopping to another port.
  - `warmup.clientFiles` pre-transforms `src/main.ts`, the layout, view and module-view `.vue` files.
- **Inline plugin `brand-index-html`**: `transformIndexHtml` replaces `%APP_NAME%` in `index.html` with `VITE_APP_NAME` (default `Guebbit`), HTML-escaping `&`, `<` and `"`.
- **Inline plugin `dev-empty-runtime-config`** (`apply: 'serve'`): the dev server answers `GET <base>config.js` with an empty JS response. The query string is ignored when matching. In production the file is written by `docker/docker-entrypoint.d/40-generate-runtime-config.sh`.
- **Third-party plugins**:
  - `vue()` treats `altcha-widget` as a custom element.
  - `vuetify({ autoImport: true })`.
  - `tailwindcss()`.
  - `vueDevTools({ launchEditor })`, which uses `LAUNCH_EDITOR` and defaults to `webstorm`. It is omitted when `mode === 'test'`.
- **`resolve.alias`**:
  - `@` → `src`
  - `@types` → `src/types`
  - `@api/schemas`, `@api/error-codes`, `@api/routes`, `@api/upload-types` → files under `contracts/rest.generated/`
  - `@api/permission-vocabulary` → `contracts/permission-vocabulary.generated`
  - `@api` → `contracts/rest.generated/index`
- **`build`**:
  - `sourcemap: 'hidden'`: maps are emitted but not referenced from the chunks.
  - `rolldownOptions.treeshake.moduleSideEffects` marks `.vue` files as side-effect free.
  - `codeSplitting` puts `@guebbit/vue-toolkit` in its own `guebbit-vue-toolkit` chunk.

## Relationships
- **`vitest.config.ts`**: the config gates `vueDevTools` on `mode === 'test'`, so it is designed to be loaded in test mode as well. The comments say the plugin is excluded in test runs, including under Stryker's sandboxed copy.

## Notes
- The `@api/*` sub-path aliases must stay declared before `@api`. Vite matches string aliases in declaration order, and the shorter key would shadow them.
- `loadEnv(mode, process.cwd(), 'VITE_')` reads both `.env` files and `process.env`, so it works on the host and in the container.
- A `--port` on the command line overrides the configured port. The e2e scripts use this to run on `E2E_APP_PORT`.
- Headless e2e scripts build once and serve with `vite preview`, so `warmup` only affects the human-driven dev loop.
