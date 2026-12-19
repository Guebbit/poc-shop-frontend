---
source: tests/unit/ui/use-media-query.spec.ts
generated_at: 2026-12-19T12:34:47.959255+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-media-query.spec.ts

## Purpose
Vitest unit tests for the `useMediaQuery` composable (`src/ui/composables/use-media-query.ts`, imported as `@/ui/composables/use-media-query.ts`). They check that it returns a ref that tracks a media query and that it releases its listener when the owning Vue effect scope stops.

## Key elements
- `fakeList(initial)`: test helper that builds a controllable stub `MediaQueryList`. It keeps a `Set` of registered listeners, with `addEventListener` and `removeEventListener` adding to and removing from that set. It returns `{ list, listeners, fire }`, where `fire(matches)` calls every listener with a stubbed `MediaQueryListEvent`.
- Test "starts at the current answer and follows a change": the ref starts at the initial `matches` value (`false`) and becomes `true` after `fire(true)`.
- Test "asks the browser for the query it was given": checks that `matchMedia` is called with `'(pointer: coarse)'`.
- Test "removes its listener when the scope stops": runs the composable inside `effectScope()`. It expects one registered listener, then zero after `scope.stop()`.

## Relationships
- `tests/support/stub.ts`: supplies `asStub`. The file uses it to cast partial objects to `MediaQueryList` and `MediaQueryListEvent`.
- `tests/support/unit/expect-warning.ts`: it is listed as a graph neighbor, but this file does not import or use it.

## Notes
- Each test replaces the global `matchMedia` with `vi.stubGlobal`. The file does not restore it, so any cleanup (such as `vi.unstubAllGlobals`) must come from the Vitest config or setup. That is not visible here.
- Because the stub implements only `matches`, `addEventListener` and `removeEventListener`, the tests rely on the composable using nothing else from `MediaQueryList`.
