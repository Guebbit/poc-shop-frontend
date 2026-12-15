---
source: tests/support/unit/wire-modules.ts
source_sha256: 4a9eed041b759a56e7b87856c8c0cb810e3edc9d3896113314771c006f953b0d
context_sha256: e5f0abd6b98f93f841d66a2104c2f9d599ffbfbca3dfa75b9ae91b97e39b04ef
generated_at: 2026-12-14T14:35:08.130116+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/wire-modules.ts

## Purpose
Test helper that wires the enabled modules into the core runtime the same way `src/main.ts` does at boot. The infrastructure tier cannot import `@/modules`, so locale dictionaries, audit flags, record targets and response schemas are handed down by the composition root. Specs that exercise those subsystems must do the same. Otherwise they run against a build with little vocabulary and no contract validation. Skipping the wiring does not crash. Translation keys render as their own names and unmapped responses go unvalidated.

## Key elements
- `wireModulesIntoCore(): void` is the only export. It does the following:
  - Registers locale contributors (`registerLocaleContributors`) and locale overrides (`registerLocaleOverrides`).
  - Wires the session credential through `wireSessionCredential` from `./fake-session.ts`.
  - Registers audit targets, audit flags and event targets.
  - If `shouldValidateResponses()` is true, calls `loadResponseSchemas(...)`.
  - Takes all inputs from the `collectModule*` functions in `@/kernel/registry`, applied to `enabledModules` from `@/modules`.

## Relationships
- `src/kernel/registry.ts` supplies the `collectModuleLocales`, `collectModuleLocaleOverrides`, `collectModuleSession`, `collectModuleAuditTargets`, `collectModuleAuditFlags`, `collectModuleEventTargets` and `collectModuleResponseSchemas` collectors.
- The account module specs listed as neighbors (`auth-login-mfa`, `auth-signup`, `auth-session`, `oauth-buttons`, `login-antibot` and others) depend on this helper, and are presumably callers. They get the wiring done before running.
- `src/infrastructure/utils/logger.ts` is a graph neighbor. This file does not import it, so no interaction is visible here.

## Notes
- **Synchronous by design.** The return type is `void` so the ~90 call sites do not need to become async. The dictionaries wire synchronously.
- **Response schemas load lazily.** They are only requested when `shouldValidateResponses()` is true. Under Vitest's default `MODE: 'test'` it is false, so they are not loaded.
- **Schema load failures.** Callers cannot await, so a failed load is rethrown from the `.catch` handler as `Error('Test setup: the response schemas could not be loaded.', { cause })`. That becomes an unhandled rejection and Vitest fails the run, instead of the suite quietly running without validation. The code comment says 174 specs call this at module scope.
- **Specs that assert on validation timing.** A spec that stubs `VITE_VALIDATE_RESPONSES=true` needs the rows in place before its first request. It should await `loadResponseSchemas` itself instead of using this helper. The `response-schema-map` and `http-validate-responses` unit specs are examples.
- **Do not use with `vi.resetModules()`.** The reset gives the spec different copies of the core modules than the ones imported here. Such specs must re-wire inline against their own freshly imported instances. The `http-validate-responses` unit spec is an example.
