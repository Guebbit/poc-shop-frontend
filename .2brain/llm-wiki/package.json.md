---
source: package.json
source_sha256: 6179760ca483277c429823a89bd4efd83dc4e636015fbba90dbc46d8a31132bb
context_sha256: e3542e25d21f233452e0893bb16790ce5e207ca3f97c728173c8108e9289ed29
generated_at: 2026-12-19T10:45:18.830972+00:00
model: claude-code:claude-sonnet-5-5
---

# package.json

## Purpose
npm manifest for `poc-shop-frontend` (v3.0.0, private, ESM, AGPL-3.0-or-later). It defines the Vue/Vite frontend's dependencies and serves as the command hub for development, builds, linting, contract code generation, auditing, unit/E2E/visual/Lighthouse/mutation testing, docs, and container workflows.

## Key elements
- **Dev and build**
  - `dev` runs Vite.
  - `build` runs `type-check-only` (`vue-tsc --build --force`) in parallel with `build-only` (`vite build`) via `run-p`.
  - `preview` runs `vite preview`.
  - `build:e2e` builds into `dist-e2e` with `VITE_VALIDATE_RESPONSES`, `VITE_VALIDATE_REQUESTS`, `VITE_CONTRACT_THROW`, `VITE_TEST_CARDS` and `VITE_I18N_PSEUDO` set.
  - `backend:demo` runs `scripts/demo/run-backend.ts`.
- **Quality checks**
  - `lint` and `lint:fix` run ESLint with `--max-warnings 0` and a larger heap. `lint:fix` also passes `--prune-suppressions`.
  - `prettier:check` and `prettier:fix` run Prettier.
  - `check:*` scripts cover contracts, spec pairing, docs links, architecture (`depcruise src`), workflows, expiry and unpushed commits.
  - `verify:consistency` chains all the `check:*` scripts.
- **Audits**: `audit:*` scripts cover design-manual capture/plan/check, CSS, unused locale keys, shallow-code candidates, unused code (`knip`), duplicates (`jscpd`), test-honesty candidates, check-clean and tier parity.
- **Tests**
  - `test` runs `test:unit` (`vitest run`) and then `test:e2e`.
  - `test:unit:ci` also writes a JSON report via the Vitest `--outputFile` option.
  - The E2E scripts are `test:e2e` (sharded), `test:e2e:serial`, `test:e2e:antibot`, `test:e2e:visual`, `test:e2e:visual:update`, `test:e2e:live` and `test:e2e:dev`.
  - Other test scripts are `test:lighthouse*`, `test:mutation*` and `test:report`.
- **Docs**: `docs:dev`, `docs:build` and `docs:preview` run VitePress on `docs`.
- **Containers**: `compose`, `compose:restart` and `compose:rebuild` use `${CONTAINER_ENGINE:-podman}`.
- **Code generation**
  - `gen:module-registry`, `gen:api` (orval plus post-processing into `contracts/rest.generated/`), `gen:asyncapi`, `gen:permission-vocabulary` and `gen:shared-rules`.
  - `regenerate` runs all of them.
- **Aggregates**: `complete`, `complete:fix` and `complete:light:fix` chain lint, prettier, consistency checks, build, docs build and tests.
- **Hooks**: `postinstall` runs `regenerate`. `prepare` runs `husky`.
- **Dependencies**
  - Runtime: Vue 3, vue-router, pinia, vue-i18n, Vuetify, Tailwind, `@tanstack/vue-query`, axios, zod, `@casl/ability`, Grafana Faro, mermaid, `@guebbit/*` toolkits, zxcvbn-ts, altcha and others.
  - Dev: Cypress (with axe and real-events), Vitest, Stryker, MSW, ESLint with many plugins, orval, `@asyncapi/modelina`, knip, jscpd, dependency-cruiser, Lighthouse, husky, commitlint, lint-staged and others.

## Relationships
- `docs/reference/package-dependencies.md` documents the dependencies declared here.
- `docs/reference/tests-e2e.md` documents the E2E workflow. The `test:e2e*` scripts and `build:e2e` implement it.
- The `test:e2e*` scripts use `start-server-and-test`, with ports taken from the `{E2E_APP_PORT}` and `{E2E_BACKEND_PORT}` placeholders. Specs are located under `tests/e2e/specs/` and `src/modules/*/tests/e2e/`.

## Notes
- `postinstall` runs the full `regenerate` chain, so `npm install` regenerates the files under `contracts/`.
- `build` fails on type errors because `type-check-only` runs alongside `build-only`.
- `test:e2e:serial` and `test:e2e:live` select specs with `E2E_SPEC`. Both exclude `.antibot` specs by default, and `test:e2e:serial` also excludes `.visual` specs.
- `.antibot` specs run only through `test:e2e:antibot`, which starts the backend demo with `--antibot`. `.visual` specs run only through the `test:e2e:visual*` scripts.
- The visual scripts set `VITE_UMAMI_*` to dummy values and launch Electron with `--hide-scrollbars`.
- Some dependencies are pinned exactly, such as `qrcode`, `lighthouse` and `cypress`. Others use `~`, such as `vuetify`, `driver.js` and `eslint-plugin-vue`.
