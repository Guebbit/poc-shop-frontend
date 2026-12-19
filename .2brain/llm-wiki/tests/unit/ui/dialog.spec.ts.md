---
source: tests/unit/ui/dialog.spec.ts
generated_at: 2026-12-19T12:32:01.150367+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/dialog.spec.ts

## Purpose
Unit tests for the dialog store (`useDialogStore`, imported from the `src/ui/dialog.ts` module via the `@/ui/dialog.ts` alias), a queue of confirmation questions where each question is answered by exactly one promise. The tests exercise the store directly, with no component tree. The host component is described as a thin Vuetify wrapper, so the store holds the contract.

## Key elements
- **`beforeEach`**: installs a fresh Pinia (`setActivePinia(createPinia())`) so each test gets an isolated store.
- **Queueing test**: `confirm({ message, color })` adds an entry to `store.queue` that carries the given fields.
- **Link test**: an optional `link` (`{ to, label, note }`) is passed through to the queued entry unchanged. Entries without a link have no `link` property.
- **Answer tests**: `answer(true)` makes the `confirm` promise resolve `true`. `answer(false)` makes it resolve `false`. The test title says a dismissal counts as a decline.
- **Ordering test**: questions are answered first-in, first-out. Each `answer` call resolves only the oldest pending question and removes it from the queue.
- **`declineAll` test**: resolves every pending question with `false` and empties the queue.
- **Empty-queue test**: calling `answer(true)` when nothing is queued does not throw.

## Relationships
No graph neighbors are recorded. The file imports `useDialogStore` from the `@/ui/dialog.ts` alias, the code under test, and otherwise relies on `vitest` and `pinia`.

## Notes
- `confirm` never rejects. Several tests discard its promise with `void`, and the ESLint no-floating-promises rule is disabled inline for those lines with that justification.
- Tests that check resolution return the assertion or a `Promise.all` chain rather than using `async`/`await`.
