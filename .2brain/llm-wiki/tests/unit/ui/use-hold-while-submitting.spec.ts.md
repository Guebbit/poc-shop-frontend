---
source: tests/unit/ui/use-hold-while-submitting.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T15:12:25.315546+00:00
=======
source_sha256: 9e6239126b22b24cb9facb977123161f603eb5bef53df6e57edf2e8c947a0244
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T06:48:55.183759+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-hold-while-submitting.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for the `holdWhileSubmitting` composable. They pin down the behavior that an edit form's hydration source stays fixed while a save is in flight, and that a rolled-back save (the old content returning) does not count as a change worth re-hydrating from.

## Key elements
- **`holdWhileSubmitting(busy, getter)`** (imported from `src/ui/composables/use-hold-while-submitting.ts` via the `@/ui/composables/use-hold-while-submitting.ts` alias): takes a `busy` ref and a getter, and returns a ref (`held`) of the held value. The tests cover four cases:
  - **Follows the record when idle:** with `busy` false, `held.value` tracks the getter's result as the record changes.
  - **Freezes while busy:** once `busy` is true, later record changes (for example an optimistic patch) do not reach `held.value`.
  - **Same object after rollback:** if `busy` goes true, the record changes and then returns to its original content, and `busy` goes false, then after `await nextTick()` `held.value` is the identical object (`toBe`) as before. Nothing re-hydrates.
  - **Moves to saved content after the save:** if the record changes while `busy` is true and `busy` then becomes false, `held.value` equals the new content.

## Relationships
No graph neighbors. The file only imports `holdWhileSubmitting` from the composable it tests, plus `ref` and `nextTick` from `vue` and `describe`/`it`/`expect` from `vitest`.

## Notes
- Several tests use a getter that returns a fresh copy (`() => ({ ...record.value })`). The rollback test therefore relies on `holdWhileSubmitting` comparing content, not object identity, to decide whether the held value changes.
- The rollback test uses `toBe` (identity), while the others use `toEqual`.
- The "saved content" test is synchronous with no `nextTick`, so the release of the hold on `busy` going false is expected to be visible immediately.
=======
Vitest unit tests for the `holdWhileSubmitting` composable. They pin down that an edit form's hydration source stays frozen while a save is in flight, and that a rolled-back save (the old content restored) doesn't count as a change worth re-hydrating from.

## Key elements
- **`holdWhileSubmitting(busy, source)`** (imported from `src/ui/composables/use-hold-while-submitting.ts`): takes a busy ref and a getter, and returns a ref (`held`) that tracks the getter's value. The tests cover four behaviors:
  - **Follows the record when idle:** with `busy` false, `held` updates as the underlying record changes.
  - **Freezes while busy:** once `busy` is true, changes to the record (e.g. an optimistic patch) don't reach `held`.
  - **Rollback keeps the same object:** if the record changes and then returns to its original content while busy, then `busy` goes false and `nextTick` runs, `held.value` is the identical object (`toBe`) as before. Nothing re-hydrates.
  - **Moves to saved content after the save:** if the record changes to new content while busy and `busy` then goes false, `held` reflects the saved content (`toEqual`).

## Relationships
Its only import from the codebase is `holdWhileSubmitting`. Otherwise it uses `vue` (`ref`, `nextTick`) and `vitest`.

## Notes
- The freeze and rollback tests use a getter that returns a fresh copy (`{ ...record.value }`). That makes the identity check in the rollback test meaningful: `held` must keep the original object even though the getter yields new objects.
- The rollback test awaits `nextTick()`, but the "moves to the saved content" test checks synchronously. That suggests `held` is computed or evaluated lazily and doesn't depend on a watcher flush in that case.
>>>>>>> core
