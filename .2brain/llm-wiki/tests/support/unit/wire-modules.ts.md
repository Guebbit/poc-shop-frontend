---
source: tests/support/unit/wire-modules.ts
source_sha256: 4a9eed041b759a56e7b87856c8c0cb810e3edc9d3896113314771c006f953b0d
context_sha256: 869bd5725b524a7838137c6a8383324b374f33527b1d27bcdf01ac8b9ba7cade
generated_at: 2026-12-19T12:13:27.153584+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/wire-modules.ts

## Purpose
Test helper that wires the enabled modules into the core runtime the same way `src/main.ts` does at boot. `infrastructure` is the bottom tier and cannot import `@/modules`, so the composition root has to hand down response-schema rows and translation dictionaries. A spec that skips this doesn't crash. Translation keys render as their own names and unmapped responses go unvalidated, which is the silent pass this helper exists to prevent.

## Key elements
- `wireModulesIntoCore(): void` is the only export. It collects each enabled module's contributions from `enabledModules` and registers them:
  - locale dictionaries, via `registerLocaleContributors`
  - locale overrides, via `registerLocaleOverrides`
  - the session credential, via `wireSessionCredential`
  - audit targets, via `registerAuditTargets`
  - audit flags, via `registerAuditFlags`
  - event targets, via `registerEventTargets`
- If `shouldValidateResponses()` is true, it also calls `loadResponseSchemas(collectModuleResponseSchemas(enabledModules))`. That call is lazy and not awaited. If it rejects, the handler rethrows `Error('Test setup: the response schemas could not be loaded.', { cause })`. This becomes an unhandled rejection, which fails the Vitest run.

## Relationships
- The account module specs listed as neighbors (for example `auth-session.spec.ts`, `auth-signup.spec.ts` and `oauth-buttons.spec.ts`) are consumers. They call it to get real translations and contracts.
- `src/infrastructure/utils/logger.ts` is a graph neighbor. This file doesn't import it directly.

## Notes
- The header comment says about 90 call sites need it to stay synchronous. Another comment in the file says 174 specs call it at module scope. The two figures differ, so don't rely on either number.
- Dictionaries wire synchronously. Under Vitest's default `MODE: 'test'`, `shouldValidateResponses()` is false, so the response-schema chunk is normally never loaded.
- Specs that stub `VITE_VALIDATE_RESPONSES=true` and assert on validation timing must `await loadResponseSchemas` themselves, because this helper doesn't await it. The response-schema-map and http-validate-responses unit specs do this.
- Don't use it in specs that call `vi.resetModules()`. The reset gives the spec different copies of the core modules than the ones imported here. Those specs re-wire inline against their own fresh instances. The http-validate-responses unit spec is an example.
