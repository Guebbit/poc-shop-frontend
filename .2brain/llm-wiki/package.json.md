---
source: package.json
<<<<<<< HEAD
source_sha256: 2c79a39722401637cea8dae73d53085e7dd49536055f6bed0d00349ca0a40bff
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:25:26.131103+00:00
=======
source_sha256: 32972292ccd92ad966386de99df0d01d04f1dd957b9542969669ed40a9a7f6a6
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T05:58:09.115916+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# package.json

## Purpose
<<<<<<< HEAD
npm manifest for `poc-shop-frontend` (v3.0.0), a private ESM (`"type": "module"`) Vue 3 shop frontend licensed AGPL-3.0-or-later. It declares dependencies and a large set of npm scripts for development, building, code generation, linting, auditing and testing.

## Key elements
- **Core stack (dependencies):** Vue 3, vue-router, pinia, vue-i18n, Vuetify, Tailwind CSS 4, TanStack Vue Query, axios, zod, `@casl/ability` (authorization), Grafana Faro (observability), altcha, zxcvbn-ts (password strength), mermaid, driver.js, qrcode, plus the in-house `@guebbit/js-toolkit` and `@guebbit/vue-toolkit`.
- **Tooling (devDependencies):** Vite 8, TypeScript ~6.0, vue-tsc, ESLint 10 with many plugins (boundaries, unicorn, jsdoc, vuejs-accessibility, etc.), Prettier, Vitest, Cypress, MSW, fast-check, Stryker (mutation testing), Lighthouse, knip, jscpd, dependency-cruiser, orval, `@asyncapi/modelina`, VitePress, husky, commitlint, lint-staged, tsx.
- **Dev/build scripts:**
  - `dev` and `preview` run Vite.
  - `build` runs `type-check-only` (`vue-tsc --build --force`) in parallel with `build-only` (`vite build`) via `run-p`.
  - `build:e2e` builds into `dist-e2e` with validation and test flags: `VITE_VALIDATE_RESPONSES`, `VITE_VALIDATE_REQUESTS`, `VITE_CONTRACT_THROW`, `VITE_TEST_CARDS` and `VITE_I18N_PSEUDO`.
  - `backend:demo` runs `scripts/demo/run-backend.ts`.
- **Code generation:**
  - `gen:module-registry`, `gen:api` (orval, then post-processing scripts producing `contracts/rest.generated/*`), `gen:asyncapi`, `gen:permission-vocabulary` and `gen:shared-rules`.
  - `regenerate` runs all of them.
  - `postinstall` runs `regenerate`.
  - `prepare` runs `husky`.
- **Quality scripts:**
  - `lint` and `lint:fix` run ESLint with an 8 GB heap and `--max-warnings 0`.
  - `prettier:check` and `prettier:fix` run Prettier.
  - `check` verifies generated registries and rules are current, checks spec identity and doc references, and runs `depcruise src`.
  - The `audit:*` scripts cover design manual, CSS, unused locale keys, shallow code, unused code (knip), duplicates (jscpd), test-honesty candidates, check-clean and tier parity.
- **Test scripts:**
  - Unit: `test:unit` and `test:unit:ci` (vitest), `test:order-random`.
  - E2E (Cypress): `test:e2e` (sharded), `test:e2e:serial`, `test:e2e:antibot`, `test:e2e:visual` and `:update`, `test:e2e:live`, `test:e2e:dev`.
  - Other: `test:lighthouse*`, `test:mutation*` and `test:report`.
  - `test` runs unit then e2e.
- **Aggregates:** `complete` (lint, prettier check, check, build, docs build, test), `complete:fix`, and `complete:light:fix` (skips the build, docs build and e2e).
- **Docs/containers:** `docs:dev`, `docs:build` and `docs:preview` use VitePress. `compose*` wraps `${CONTAINER_ENGINE:-podman} compose`.
- **`overrides`:** pins `jsonpath-plus` to `^10.4.0`.

## Relationships
No graph neighbors. The scripts reference `scripts/`, `contracts/`, `docs/`, `src/` and `tests/` paths. They also rely on config files such as the Vite, ESLint, orval, Cypress, knip and jscpd configs, which are not part of this graph.

## Notes
- `npm install` triggers `postinstall`, which regenerates all contract and registry files. It therefore needs the generators' inputs to be present, for example `contracts/authorization-keys.generated.yaml`.
- E2E scripts use `scripts/e2e/with-ports.ts` and `start-server-and-test`, with `{E2E_APP_PORT}` and `{E2E_BACKEND_PORT}` placeholders for ports. Some of them start the demo backend; `test:e2e` runs `scripts/e2e/run-shards.ts` instead of calling Cypress directly.
- Visual e2e runs point Umami analytics at an unreachable local address and pass `--hide-scrollbars` to Electron. This keeps snapshots deterministic.
- The default container engine is Podman and can be overridden with `CONTAINER_ENGINE`.
=======
npm manifest for `boilerplate-vue-frontend` (v3.0.0, private, ESM, AGPL-3.0-or-later). It declares the Vue 3 frontend's dependencies and an extensive set of npm scripts for development, building, linting, contract/code generation, testing (unit, E2E, visual, mutation, Lighthouse), auditing, docs, and containers.

## Key elements
- **Dev/build**
  - `dev` runs Vite.
  - `build` runs `type-check-only` (`vue-tsc --build --force`) in parallel with `build-only` (`vite build`) via `run-p`.
  - `preview` runs `vite preview`.
  - `backend:demo` runs `scripts/demo/run-backend.ts`.
- **Quality gates**
  - `lint` runs ESLint with `--max-warnings 0` and an 8 GB heap. `lint:fix` adds `--fix --prune-suppressions`.
  - `prettier:check` and `prettier:fix` run Prettier.
  - `check:*` scripts cover contracts, spec pairing, docs links, architecture (`depcruise src`), workflows, expiry, and unpushed changes.
  - `verify:consistency` chains all the `check:*` scripts.
- **Aggregates**
  - `complete` runs lint, prettier check, consistency checks, build, docs build, and tests.
  - `complete:fix` is the same with auto-fixing.
  - `complete:light:fix` skips the full build, docs build, and E2E, and runs only type-check and unit tests.
- **Code generation**
  - `gen:module-registry`, `gen:api` (Orval plus several post-processing scripts that write into `contracts/rest.generated/`), `gen:asyncapi`, `gen:permission-vocabulary`, and `gen:shared-rules`.
  - `regenerate` runs all of them in sequence.
- **Testing**
  - `test` runs `test:unit` (Vitest) and then `test:e2e`.
  - `test:e2e` builds `dist-e2e` via `build:e2e` and runs Cypress through `scripts/e2e/with-ports.ts` and `run-shards.ts`.
  - Variants: `:serial`, `:antibot`, `:visual`, `:visual:update`, `:live`, `:dev`.
  - Others: `test:lighthouse*`, `test:mutation*` (Stryker), `test:report`.
- **Audits**: `audit:design:*`, `audit:css`, `audit:locale-keys`, `audit:shallow`, `audit:unused` (knip), `audit:duplicates` (jscpd), `audit:test-candidates`, `audit:check-clean`, `audit:tier-parity`.
- **Docs and containers**: `docs:dev`, `docs:build`, and `docs:preview` use VitePress. `compose*` wraps `${CONTAINER_ENGINE:-podman} compose`.
- **Lifecycle hooks**: `postinstall` runs `regenerate`, and `prepare` runs `husky`.
- **Dependencies** (runtime): Vue 3, Vuetify, Pinia, vue-router, vue-i18n, TanStack Vue Query, Axios, Zod, CASL, Tailwind 4, Mermaid, driver.js, Grafana Faro, altcha, zxcvbn-ts, qrcode, and the `@guebbit` toolkits.
- **devDependencies**: Vite and Vitest tooling, Cypress (plus axe and real-events), Stryker, ESLint with many plugins, Orval, AsyncAPI Modelina, dependency-cruiser, knip, jscpd, Lighthouse, MSW, Prettier, Husky, lint-staged, and commitlint. The list is truncated in the source I was given.

## Relationships
No graph neighbors are listed. The scripts reference these paths:
- `scripts/` holds the tsx-driven tooling for contracts, e2e, audit, mutation, lighthouse, ci, pairing, and docs.
- `contracts/` holds generated outputs.
- `tests/e2e/` and `src/modules/*/tests/e2e/` hold the Cypress specs.
- `docs/` is the VitePress site.
- `src/` is checked by dependency-cruiser.

## Notes
- `postinstall` regenerates all contract artifacts, so `npm install` depends on the generators working.
- E2E scripts use `{E2E_APP_PORT}` and `{E2E_BACKEND_PORT}` placeholders, which are resolved by `scripts/e2e/with-ports.ts`.
- `build:e2e` sets `VITE_VALIDATE_RESPONSES`, `VITE_VALIDATE_REQUESTS`, `VITE_CONTRACT_THROW`, and `VITE_I18N_PSEUDO` to true and outputs to `dist-e2e`.
- E2E specs named `*.antibot.cy.ts` and `*.visual.cy.ts` are excluded from the default run and have their own scripts.
- The visual scripts point Umami at an unreachable local address.
- The container engine defaults to Podman and can be overridden with `CONTAINER_ENGINE`.
- Some dependencies are pinned exactly (e.g. `qrcode`, `postcss`, `cypress`, `lighthouse`), and others use `~` ranges (`vuetify`, `driver.js`).
>>>>>>> core
