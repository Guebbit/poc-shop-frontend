---
source: tests/unit/kernel/module-setup.spec.ts
source_sha256: 33f646469cd5e6fe1609752d3cd9cd6ffff4c8fa1b21c4db749048bc9696129b
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:53:49.821523+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/module-setup.spec.ts

## Purpose
Unit tests for `runModuleSetups` from `@/kernel/registry`, the function `main.ts` calls after mount so that each listed module's boot work runs once. The file checks that every module's `setup` runs exactly once and that modules without a `setup` don't cause errors.

## Key elements
- `moduleWith(name, setup?)`: local test helper that builds an `AppModule` with an empty `routes` array. It adds a `setup` property only when one is passed.
- `describe('runModuleSetups')`, with two tests:
  - Runs the `setup` of every module in the list, once each. It uses two `vi.fn()` spies and asserts each was called exactly once.
  - Skips a module with no boot work. It asserts that `runModuleSetups` does not throw when given a module without `setup`.

## Relationships
- Imports `runModuleSetups` and the `AppModule` type from `@/kernel/registry`, which is the code under test.

## Notes
- The tests don't check execution order across modules, error handling, or return values. They only cover call counts and not throwing.
- `setup` is optional on `AppModule`, and the helper omits the property entirely rather than setting it to `undefined`.
