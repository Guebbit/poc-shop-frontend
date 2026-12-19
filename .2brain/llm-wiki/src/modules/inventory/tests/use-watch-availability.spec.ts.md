---
source: src/modules/inventory/tests/use-watch-availability.spec.ts
source_sha256: 8a2a63086f406a904321b7f36121cc51cc05651f2ddd9baecbd5f0f02d9e189f
context_sha256: 9b4b25940c26988b6e2eec83e9298353127d5703723cc19aebb7ce7ef2e273be
generated_at: 2026-12-19T11:26:29.316834+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/use-watch-availability.spec.ts

## Purpose
Vitest spec for the `useWatchAvailability` composable. It checks that availability is read when the ids on screen change and when the shopper returns to the tab. It also checks that listening stops when the host component unmounts, and that a failed read neither throws nor clears what is on screen.

## Key elements
- **`vi.mock('@api', ...)`**: keeps the real `@api` exports and replaces `listProductAvailability` with a `vi.fn()`.
- **`shown` / `shownIds`**: a module-level `ref<string[]>` holding the ids on screen, and the getter passed to the composable. Cases change `shown.value` to simulate a page change.
- **`mountHost(staleTime)`**: mounts a minimal component whose `setup()` calls `useWatchAvailability(shownIds, staleTime)` and renders an empty `div`. It returns the wrapper.
- **`beforeEach`**:
  - sets a fresh Pinia;
  - calls `clearAvailability()`;
  - resets `shown` to `['a']`;
  - makes the mock resolve each requested id as `in_stock`.
- **Test cases**:
  - reads the ids on mount;
  - reads the new ids when `shown` changes;
  - reads again on window `focus` when `staleTime` is 0;
  - reads on `visibilitychange` only when the state is `visible`, not `hidden`;
  - skips the focus read when `staleTime` is 30,000 and the answer is fresh;
  - makes no reads after unmount;
  - keeps the existing availability when a read rejects, without throwing;
  - when the session viewer changes, drops the previous answer and reads again.

## Relationships
- Tests `useWatchAvailability` from `../composables/use-watch-availability`, calling it through the host component.

## Notes
- The tests assert on calls to the mocked `listProductAvailability`, such as `{ id: ['a'] }`.
- Focus and visibility are triggered by dispatching real DOM events: `dispatchEvent(new Event('focus'))` on the window, and `visibilitychange` on `document` with `visibilityState` spied via `vi.spyOn(document, 'visibilityState', 'get')`.
- The `staleTime` argument decides whether a refocus triggers a read. 0 allows no age, so every refocus reads, and 30,000 leaves a fresh answer alone.
- In the viewer-switch test, the mock then returns `{ items: [] }`. The expected result is that `availabilityOf('a')` is `undefined`, because the earlier answer is forgotten and not kept.
