---
source: tests/unit/ui/use-hold-while-submitting.spec.ts
source_sha256: 9e6239126b22b24cb9facb977123161f603eb5bef53df6e57edf2e8c947a0244
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:34:25.983363+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-hold-while-submitting.spec.ts

## Purpose
Vitest unit tests for the `holdWhileSubmitting` composable. The tests pin down one rule: the source an edit form hydrates from must not move while a save is in flight, and a rolled-back save (the old content returning) must not count as a change that triggers re-hydration.

## Key elements
- **`holdWhileSubmitting(busy, getter)`** (imported from `src/ui/composables/use-hold-while-submitting.ts`): called in the tests with a `busy` ref and a getter. It returns a ref-like `held` with a `.value`.
- **Test: follows the record while no save is running.** With `busy` false, `held.value` tracks the getter. Changing the record from `a` to `b` updates `held`.
- **Test: freezes while busy.** After `busy` becomes true, a later change to the record (an optimistic patch) does not change `held.value`.
- **Test: returns the same object after a rollback.** `busy` goes true, the record changes to `typed` and then back to `a`, and `busy` goes false. After `nextTick`, `held.value` is the identical object (`toBe`) as before. The getter returns a fresh copy (`{ ...record.value }`) each time, so this checks identity, not just equality.
- **Test: moves to the saved content once the save is over.** Starting with `busy` true, the record changes to `saved` and `busy` goes false. `held.value` then equals the saved content.

## Relationships
The only dependency is the module under test, `holdWhileSubmitting`, plus Vue's `ref` and `nextTick` and Vitest. The dependency graph lists no other neighbors.

## Notes
- The rollback test's `toBe` assertion shows that the composable must keep the previous object when the post-save content is equal to it. It cannot just re-run the getter, because the getter returns a new object each time.
- The rollback test awaits `nextTick`. The "moves to saved content" test asserts synchronously, so the final value there must be available without waiting for a tick.
