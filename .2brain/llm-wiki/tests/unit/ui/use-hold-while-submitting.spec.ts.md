---
source: tests/unit/ui/use-hold-while-submitting.spec.ts
generated_at: 2026-12-14T15:12:25.315546+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-hold-while-submitting.spec.ts

## Purpose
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
