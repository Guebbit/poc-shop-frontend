---
source: tsconfig.node.json
<<<<<<< HEAD
generated_at: 2026-12-14T15:14:29.813632+00:00
=======
generated_at: 2026-12-19T06:50:22.679458+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tsconfig.node.json

## Purpose
<<<<<<< HEAD
TypeScript project config for the Node-side code in the repo: build/tooling configs, scripts, and test-support code that runs in Node rather than the browser. It type-checks these files only (`noEmit`) against Node 26 defaults.

## Key elements
- `extends`: the `@tsconfig/node26` package's base `tsconfig.json`, which supplies the Node 26 settings.
- `include`: an explicit allowlist of Node-run files:
  - Tool configs: `vite.config.*`, `vitest.config.*`, `orval.config.*`, `knip.config.*`, `cypress.config.*`.
  - `scripts/**/*.ts`.
  - A few UI/infrastructure files shared with configs: `src/ui/vuetify/theme.ts`, `src/ui/vuetify/breakpoints.ts`, `src/infrastructure/http/contract-mismatch-text.ts`.
  - Cypress task helpers in `tests/support/e2e/` (layout, visual, a11y, touch, spec-report, admin-api).
  - Lighthouse code: `tests/support/lighthouse/**`, `tests/lighthouse/**`, `src/modules/*/tests/lighthouse.ts`.
  - Other test support: `tests/support/scenario-description.ts`, `src/modules/*/tests/e2e/tasks.ts`, `src/modules/*/tests/node/**/*.ts`.
- `compilerOptions`:
  - `composite: true` and `noEmit: true`.
  - `tsBuildInfoFile` is `./node_modules/.tmp/tsconfig.node.tsbuildinfo`.
  - `module: ESNext` with `moduleResolution: Bundler`.
  - `types: ["node"]`, so only Node globals are loaded.

## Relationships
- `vitest.config.ts` and `vitest.config.mutation.ts` match the `vitest.config.*` include pattern, so they are type-checked under this config.
- `tsconfig.cypress.json` is a sibling config. This file also covers the Cypress config (matched by the `cypress.config.*` pattern) and the Node-side e2e task helpers, which suggests `tsconfig.cypress.json` handles the spec/browser side. That split is inferred from the include lists, not stated in the file.

## Notes
- Nothing is picked up automatically: new Node-side files must be added to `include` to be type-checked.
- `composite: true` with `noEmit: true` means it is meant to be used as a project reference, with only the `.tsbuildinfo` file written under the `node_modules` temp directory.
=======
TypeScript project config for Node-executed code: build and tool configs, scripts, and Node-side test support files. It is kept separate from the browser/app tsconfig so these files are type-checked against Node types and Node-oriented defaults.

## Key elements
- `extends`: `@tsconfig/node26/tsconfig.json` (a shared base config package, not a file in this repository), which supplies the base Node 26 settings.
- `include`: an explicit list of Node-side files:
  - Tool configs: `vite.config.*`, `vitest.config.*`, `orval.config.*`, `knip.config.*`, `cypress.config.*`.
  - `scripts/**/*.ts`.
  - A few shared source files used by those configs: `src/ui/vuetify/theme.ts`, `src/ui/vuetify/breakpoints.ts`, `src/infrastructure/http/contract-mismatch-text.ts`.
  - Cypress task and support files under `tests/support/e2e/`: `layout-task`, `visual-task`, `a11y-task`, `touch-task`, `spec-report` and `admin-api-task`.
  - Other test support: `tests/support/lighthouse/**`, `tests/support/scenario-description.ts`, `tests/support/unit/order-seed.ts`, `tests/lighthouse/**`.
  - Per-module Node code: `src/modules/*/tests/lighthouse.ts`, `src/modules/*/tests/e2e/tasks.ts`, `src/modules/*/tests/node/**/*.ts`.
- `compilerOptions`:
  - `composite: true`, so the project can be used as a TypeScript project reference.
  - `noEmit: true`, so the project is type-check only.
  - `tsBuildInfoFile` is `./node_modules/.tmp/tsconfig.node.tsbuildinfo`.
  - `module: ESNext` and `moduleResolution: Bundler`.
  - `types: ["node"]`, so only Node globals are loaded.

## Relationships
- `vitest.config.ts` and `vitest.config.mutation.ts` both match the `vitest.config.*` include pattern. This config is what type-checks them under Node settings.

## Notes
- The `include` list is explicit and not a broad glob. A new Node-only file, such as a Cypress task or a shared constant used by a config, must be added here to be type-checked.
- Files in `src/` that are shared between app and tooling (theme, breakpoints, contract-mismatch text) are listed here too, so they get checked under Node types as well.
- `types` is limited to `node`, so DOM and test-runner globals are not available in these files unless they are imported.
>>>>>>> core
