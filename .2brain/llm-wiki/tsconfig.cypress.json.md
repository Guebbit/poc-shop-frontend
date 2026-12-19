---
source: tsconfig.cypress.json
source_sha256: df71327d7c969e385af6dafa7505830265b26c46d083338f86ab4dd6ee44c1c4
context_sha256: e42ef49de83de9e959fe1aa75e4d6983da681d20c775f3cd083b12eb6e3c1b58
generated_at: 2026-12-19T12:35:50.608511+00:00
model: claude-code:claude-sonnet-5-5
---

# tsconfig.cypress.json

## Purpose
TypeScript project config for the Cypress e2e layer: specs, support code, Lighthouse helpers, Node-side module tests and `cypress.config.ts`. It extends `tsconfig.app.json`, but swaps in Cypress' ambient types. It also claims the per-domain e2e specs that the app project excludes.

## Key elements
- **`extends: ./tsconfig.app.json`**: inherits the app's settings (ESNext + DOM libs).
- **`include`**: lists the files this project owns:
  - `tests/e2e/**`, `tests/support/e2e/**`, `tests/support/lighthouse/**`, `tests/lighthouse/**`
  - `src/modules/*/tests/e2e/**` and `src/modules/*/tests/node/**`
  - `cypress.config.ts`
  - shared support: `tests/support/stub.ts`, `problem-stub.ts`, `scenario-description.ts`
  - generated contract files under `contracts/rest.generated/` (an error-code list and Zod response schemas)
  - `scripts/**/*.ts`
  - app files the e2e code reads: `src/ui/vuetify/theme.ts`, `src/ui/vuetify/breakpoints.ts`, `src/infrastructure/http/contract-mismatch-text.ts`
- **`exclude: []`**: clears the exclusions inherited from the app config.
- **`compilerOptions.composite: true`**: makes this a project-references project.
- **`tsBuildInfoFile`**: `./node_modules/.tmp/tsconfig.cypress.tsbuildinfo`.
- **`types`**: `["cypress", "node", "jsdom"]`.

## Relationships
- **`cypress.config.ts`**: is included in this project. Its `specPattern` finds the per-domain specs under `src/modules/*/tests/e2e`. It imports the `scripts/**` files, which are included here for that reason.
- **`tsconfig.node.json`**: no direct reference appears in this file. The config sits beside it as a separate project.

## Notes
- Any file that a composite project imports but doesn't include fails with TS6307. That is why `include` has shared helpers, generated contracts and a few `src/` files that aren't e2e code. Add a file here when new e2e or script code imports it.
- The base `tsconfig.app.json` excludes `src/modules/*/tests/**`, so this project is the only one that type-checks those specs.
- `tests/support/stub.ts` is described in the file as the repo's one sanctioned cast seam. It is shared with the Vitest project (`tsconfig.vitest.json`), as is `scripts/**`.
- The `types` array replaces the app's ambient types.
