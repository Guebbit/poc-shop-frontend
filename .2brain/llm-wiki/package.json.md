---
source: package.json
source_sha256: 2c79a39722401637cea8dae73d53085e7dd49536055f6bed0d00349ca0a40bff
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:25:26.131103+00:00
model: claude-code:claude-sonnet-5-5
---

# package.json

## Purpose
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
