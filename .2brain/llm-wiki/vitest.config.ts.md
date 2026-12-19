---
source: vitest.config.ts
<<<<<<< HEAD
source_sha256: 624bccecd4c461b9c25476e4068f4cc009a2c294b68bd1a47364c889ccfd7e81
context_sha256: 06e8d72f1093940d4077ddcaa4912b2c8cc87e78d4eb721716a62e9d2ba4e6ca
generated_at: 2026-12-14T15:15:16.578055+00:00
=======
source_sha256: b07a65f31d526dc94d19aea9a18cfd7505115f7d4e84ec6705bf865942b0e2b5
context_sha256: 26ae35d0341d11421762d0362c14ef8cb79ef1ea8e7be7f9000d094632a22b3f
generated_at: 2026-12-19T06:50:31.458738+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# vitest.config.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest configuration for the unit and component suite, which runs in jsdom. It takes the app's resolved Vite config and merges the test settings over it. Browser, service-worker and navigation tests belong to Cypress. Mutation testing layers its own overrides on top of this file.

## Key elements
- **`resolvedViteConfig`**: calls the function exported by `vite.config.ts` with `{ command: 'serve', mode: 'test' }`. This gives `mergeConfig` a plain object.
- **`DEPTH_KNOBS` / `depthKnobs`**: an allowlist of `TEST_PROPERTY_RUNS` and `RANDOM_DATA_SEED`. Each value is read from the shell first, then from `.env` via `loadEnv`. Only these variables reach test workers, and they are passed through `test.env`.
- **Default export**: `mergeConfig(resolvedViteConfig, defineConfig({ test: {...} }))`. It is an object, not a function.
- **Notable `test` settings**:
  - `environment`: a custom jsdom environment, `tests/support/unit/jsdom-quiet-css.environment.ts`, which filters one class of CSS parser noise.
  - `environmentOptions`: sets the jsdom URL to `http://api.test/`, so the page origin matches the API origin and avoids CORS failures with MSW 3.
  - `setupFiles` and `globalSetup`: `tests/support/unit/setup.ts` and `tests/support/unit/order-seed.ts`.
  - `sequence`: `shuffle: true` with `seed: commitSeed()`.
  - `maxWorkers`: 2.
  - `execArgv`: `--no-experimental-webstorage`.
  - `env`: `VITE_API_URL: ''` plus the depth knobs.
  - `mockReset`, `restoreMocks`, `unstubEnvs` and `unstubGlobals`: all `true`.
  - `testTimeout`: 15 000 ms.
  - `include`: `tests/unit/**`, `tests/cross-cutting/**` and `src/modules/*/tests/**`, all `*.spec.ts`.
  - `exclude`: `configDefaults.exclude`.
  - `server.deps.inline`: `@guebbit/vue-toolkit` and `vuetify`.
  - `css`: `true`.
  - `root`: the directory containing this file.

## Relationships
- **`vite.config.ts`**: the base config. It is a function (it reads `VITE_APP_PORT` through `loadEnv`), so it is called here before merging.
- **`tests/support/unit/order-seed.ts`**: used two ways. `commitSeed()` is imported to seed the shuffle, and the file is also registered as a `globalSetup`.
- **`vitest.config.mutation.ts`**: merges its overrides on top of this file's default export, which is why that export is an object.
- **`tsconfig.node.json`**: no interaction is visible in this file.

## Notes
- Vitest does not type-check. A green run does not mean the specs compile, so use `npm run type-check-only`.
- Every run shuffles files and tests by a seed derived from the commit, which is printed first.
- The mock settings run before every test (`mockReset`, `restoreMocks`, `unstubEnvs`, `unstubGlobals`). Create spies and stubs in `beforeEach`. Ones made at module scope or in `beforeAll` are undone before the first test, and a `vi.fn()` given its behaviour there loses it.
- Node 25+ ships its own `localStorage` global, which stops jsdom's from being installed. The `--no-experimental-webstorage` flag turns it off.
- `maxWorkers: 2` is meant for the pre-commit path. `VITEST_MAX_WORKERS` overrides it.
- The 15 s timeout accounts for CI on a 4-vCPU runner, where full-page mounts are 3-5x slower.
- Module specs live in `src/modules/<name>/tests/`. Its `e2e/` subfolder belongs to Cypress and is not matched by the `include` globs.
>>>>>>> core
