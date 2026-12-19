---
source: tests/unit/ui/use-media-query.spec.ts
<<<<<<< HEAD
source_sha256: 851f410fca545019745e64e6ebf981418913b89207b36826adb5b6c35d08a4de
context_sha256: 1ad96d52e3a01a910e4edbfe98e984fb048a330d8a0596feff33eb2a6c8eb161
generated_at: 2026-12-14T15:13:00.920227+00:00
=======
generated_at: 2026-12-19T06:49:16.333732+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-media-query.spec.ts

## Purpose
<<<<<<< HEAD
Unit tests for the `useMediaQuery` composable (`src/ui/composables/use-media-query.ts`), which returns a ref that tracks a CSS media query and releases its listener when its Vue effect scope stops.

## Key elements
- `fakeList(initial)`: test helper that builds a controllable stub `MediaQueryList`. It records `addEventListener`/`removeEventListener` calls in a `listeners` set. It returns `{ list, listeners, fire }`, where `fire(matches)` calls every registered listener with a stubbed `MediaQueryListEvent`.
- Test "starts at the current answer and follows a change": the ref starts at the list's initial `matches` (`false`) and becomes `true` after `fire(true)`.
- Test "asks the browser for the query it was given": `matchMedia` is called with the exact query string (`'(pointer: coarse)'`).
- Test "removes its listener when the scope stops": `useMediaQuery` runs inside an `effectScope`. One listener is registered, and `scope.stop()` brings the listener count to 0.

## Relationships
- `tests/support/stub.ts`: supplies `asStub`, which casts partial objects to `MediaQueryList` and `MediaQueryListEvent` in `fakeList`.
- `tests/support/unit/expect-warning.ts`: listed as a graph neighbor, but this file does not import or use it.

## Notes
- Each test replaces the global `matchMedia` with `vi.stubGlobal`. The file does not restore globals itself, so any cleanup depends on the Vitest config (e.g. `unstubGlobals`).
- Only `addEventListener` and `removeEventListener` are stubbed on the fake list. The tests don't cover the `matches` value after the initial read, or any other `MediaQueryList` API.
=======
Vitest unit tests for the `useMediaQuery` composable (imported from `@/ui/composables/use-media-query.ts`). They check that it returns a ref that tracks a media query and stops listening when its Vue effect scope is stopped.

## Key elements
- `fakeList(initial)`: test helper that builds a controllable `MediaQueryList` stub. It keeps a `Set` of registered listeners, and `addEventListener` and `removeEventListener` add to and delete from that set. It returns `{ list, listeners, fire }`. `fire(matches)` calls every registered listener with a stub `MediaQueryListEvent`.
- Test "starts at the current answer and follows a change": stubs global `matchMedia` and checks the ref starts at the initial `matches` value. After `fire(true)`, it checks the ref is `true`.
- Test "asks the browser for the query it was given": checks `matchMedia` is called with `'(pointer: coarse)'`.
- Test "removes its listener when the scope stops": runs the composable inside an `effectScope`. It checks that one listener is registered, then that `scope.stop()` leaves none.

## Relationships
- `tests/support/stub.ts`: supplies `asStub`, which casts the partial `MediaQueryList` and `MediaQueryListEvent` objects to their full types.
- `tests/support/unit/expect-warning.ts`: a graph neighbor, but this file doesn't import or use it.

## Notes
- `matchMedia` is replaced per test with `vi.stubGlobal`. Nothing in this file restores it, so any unstubbing would have to come from Vitest config or other setup.
>>>>>>> core
