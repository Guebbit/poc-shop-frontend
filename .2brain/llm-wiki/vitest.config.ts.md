---
source: vitest.config.ts
generated_at: 2026-12-19T12:36:18.666019+00:00
model: claude-code:claude-sonnet-5-5
---

# vitest.config.ts

## Purpose
Vitest configuration for the unit and component suite, which runs in jsdom. It takes the app's resolved Vite config and merges test settings over it. Browser, service-worker and navigation tests belong to Cypress. Mutation testing layers its own overrides on top of this file.

## Key elements
- **`resolvedViteConfig`**: calls the function exported by `vite.config.ts` with `{ command: 'serve', mode: 'test' }`. This gives `mergeConfig` a plain object.
- **`DEPTH_KNOBS` / `depthKnobs`**: an allowlist of `TEST_PROPERTY_RUNS` and `RANDOM_DATA_SEED`. Values come from the shell first, then from `.env` via `loadEnv`. They are passed to workers through `test.env`. Nothing else from `.env` reaches a worker.
- **Default export**: `mergeConfig(resolvedViteConfig, defineConfig({ test: {...} }))`, an object. The `test` block sets:
  - **Environment:** the custom `tests/support/unit/jsdom-quiet-css.environment.ts` (jsdom with one class of CSS parser noise filtered). jsdom's URL is `http://api.test/`, so API calls are same-origin and avoid CORS failures.
  - **Setup:** `setupFiles` is `tests/support/unit/setup.ts`, and `globalSetup` is `tests/support/unit/order-seed.ts`.
  - **Ordering:** `sequence` shuffles files and tests with `seed: commitSeed()`.
  - **Workers:** `maxWorkers: 2`, plus `execArgv: ['--no-experimental-webstorage']` so jsdom's `localStorage` is the only one on Node 25+.
  - **Mock cleanup:** `mockReset`, `restoreMocks`, `unstubEnvs` and `unstubGlobals` are all `true`.
  - **Timeout:** `testTimeout: 15_000`.
  - **Test discovery:** `include` covers `tests/unit/**`, `tests/cross-cutting/**` and `src/modules/*/tests/**`, all matching `*.spec.ts`. `exclude` uses `configDefaults.exclude`.
  - **Dependencies and CSS:** `server.deps.inline` is `@guebbit/vue-toolkit` and `vuetify`. `css: true`.
  - **Root:** `root` is the directory containing the config file.
  - **Env:** `VITE_API_URL: ''`.

## Relationships
- **`vite.config.ts`**: its exported function is called here, and its result is the base config.
- **`tests/support/unit/order-seed.ts`**: used twice. `commitSeed()` supplies the shuffle seed, and the file itself is registered as a `globalSetup`.
- **`vitest.config.mutation.ts`**: merges its overrides on top of this file's default export. That is why the export is an object rather than a function.
- **`tsconfig.node.json`**: no interaction is visible in this file's content.

## Notes
- Vitest does not type-check, so a green run does not prove the specs compile. Use `npm run type-check-only`.
- Mocks are reset before every test. Create spies and stubs, and give `vi.fn()` its behaviour, in `beforeEach`. Setting them at module scope or in `beforeAll` loses them before the first test.
- `src/modules/*/tests/e2e/` belongs to Cypress. The `include` glob only matches files ending in `.spec.ts` under `tests/`, so those are not picked up.
- The comment about pinning the API base URL sits above `maxWorkers`, but `VITE_API_URL: ''` is the setting it describes. `VITEST_MAX_WORKERS` overrides the worker count.
- The 15 s timeout accounts for slower 4-vCPU CI runners.
