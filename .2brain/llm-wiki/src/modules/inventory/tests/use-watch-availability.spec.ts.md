---
source: src/modules/inventory/tests/use-watch-availability.spec.ts
generated_at: 2026-12-14T11:21:52.517318+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/use-watch-availability.spec.ts

## Purpose
Vitest spec for the `useWatchAvailability` composable. It checks that availability is read when the ids on screen change and when the shopper returns to the tab. It also checks that listening stops with the host component, that a failed read neither throws nor wipes what is already shown, and that a change of viewer resets the cached answers.

## Key elements
- **`vi.mock('@api', ...)`**: keeps the real `@api` exports and replaces `listProductAvailability` with a mock.
- **`shown` / `shownIds`**: a reactive `ref<string[]>` holding the ids on screen, and the getter passed to the composable. Tests change `shown.value` to simulate a page change.
- **`mountHost(staleTime)`**: mounts a minimal component that calls `useWatchAvailability(shownIds, staleTime)` and renders an empty `div`. It returns the wrapper so tests can unmount it.
- **`beforeEach`**: sets up a fresh Pinia, calls `clearAvailability()`, resets `shown` to `['a']`, and resets the mock. The default mock answers every requested id as `in_stock`.
- **Test cases** (in `describe('useWatchAvailability')`):
  - Reads the ids on screen at mount.
  - Reads the new ids when `shown` changes.
  - Reads again on window `focus` when `staleTime` is 0.
  - Reads again on `visibilitychange` only when the state is `visible`, not `hidden`.
  - Skips the read on focus when `staleTime` is 30,000 and the answer is fresh.
  - Stops reacting to focus after the host unmounts.
  - Keeps the stored availability when a read rejects (`network down`), without throwing.
  - On a viewer change in the session store, clears the old answers and reads again.

## Relationships
- Tests `useWatchAvailability` from `../composables/use-watch-availability`, the only graph neighbor, through a host component.
- Also imports `availabilityOf` and `clearAvailability` from `@/modules/products` to inspect and reset the stored availability, `useSessionStore` from `@/infrastructure/session.ts` to switch the viewer, and mocks `listProductAvailability` from `@api`. These are not graph neighbors.

## Notes
- Most cases use `staleTime = 0`, so a focus or visibility event always triggers a read. One case uses `30_000` to show that fresh data is left alone.
- Tests call `mockClear()` after mounting so the call counts cover only the event under test.
- In the viewer-change test, the mock returns `{ items: [] }` for the new viewer. The test expects `availabilityOf('a')` to be `undefined`, so the previous viewer's answer is dropped instead of being kept.
- The visibility test uses `vi.spyOn(document, 'visibilityState', 'get')` to control the tab state.
