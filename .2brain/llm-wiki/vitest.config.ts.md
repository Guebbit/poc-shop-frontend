---
source: vitest.config.ts
source_sha256: 624bccecd4c461b9c25476e4068f4cc009a2c294b68bd1a47364c889ccfd7e81
context_sha256: 06e8d72f1093940d4077ddcaa4912b2c8cc87e78d4eb721716a62e9d2ba4e6ca
generated_at: 2026-12-14T15:15:16.578055+00:00
model: claude-code:claude-sonnet-5-5
---

# vitest.config.ts

## Purpose
Vitest configuration for the unit and component suite, which runs in jsdom. It takes the app's resolved Vite config and merges test settings over it. Browser, service-worker and navigation tests belong to Cypress. Mutation testing layers its own overrides on this file.

## Key elements
- **Default export**: `mergeConfig(resolvedViteConfig, defineConfig({ test: {...} }))`. It is a plain object, not a function.
- **`resolvedViteConfig`**: `viteConfig({ command: 'serve', mode: 'test' })`. `vite.config.ts` exports a function, so it is called here before merging.
- **`DEPTH_KNOBS` / `depthKnobs`**: an allowlist of `TEST_PROPERTY_RUNS` and `RANDOM_DATA_SEED`. Each value comes from the shell first, then from `.env` (read via `loadEnv`). Only these reach the workers through `test.env`, alongside `VITE_API_URL: ''`.
- **Environment**: a custom jsdom environment, `tests/support/unit/jsdom-quiet-css.environment.ts`, with `environmentOptions.jsdom.url` set to `http://api.test/`. This makes the page origin match the API's, so jsdom's CORS enforcement doesn't fail mocked calls.
- **Setup**: `setupFiles: ['tests/support/unit/setup.ts']`.
- **Mock hygiene**: `mockReset`, `restoreMocks`, `unstubEnvs` and `unstubGlobals` are all `true`, so state is reset before every test.
- **Resources**: `maxWorkers: 2` and `testTimeout: 15_000`.
- **`execArgv`**: `--no-experimental-webstorage`, so Node 25+'s built-in `localStorage` doesn't shadow jsdom's.
- **`include`**: `tests/unit/**/*.spec.ts`, `tests/cross-cutting/**/*.spec.ts` and `src/modules/*/tests/**/*.spec.ts`. `exclude` is Vitest's defaults.
- **`server.deps.inline`**: `@guebbit/vue-toolkit` and `vuetify`, because vuetify's ESM build ships raw `.css` imports.
- **Other settings**: `css: true`, and `root` set to the config's own directory.

## Relationships
- **`vite.config.ts`**: the base config. It is imported and called as a function, and the test settings are merged over its result.
- **`vitest.config.mutation.ts`**: merges its own overrides on top of this file's object default export. This is why the export stays an object.
- **`tsconfig.node.json`**: no interaction is visible in this file's content.

## Notes
- Vitest does not type-check. A green run doesn't prove that specs compile; use `npm run type-check-only`.
- Spies and stubs created at module scope or in `beforeAll` are undone before the first test, and a `vi.fn()` loses its behaviour the same way. Create and configure them in `beforeEach`.
- `maxWorkers: 2` keeps the pre-commit path light, and `VITEST_MAX_WORKERS` overrides it.
- The 15 s timeout exists because mounting full page specs on a 4-vCPU CI runner is 3-5x slower than on a dev machine.
- Module specs live in `src/modules/*/tests/`, but the `e2e/` subfolder there belongs to Cypress. The include globs only match spec files directly under the listed paths, which keeps the Cypress `e2e/` subfolder out.
