---
source: tests/unit/app/use-focus-tooltip.spec.ts
generated_at: 2026-12-14T14:41:23.345144+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/use-focus-tooltip.spec.ts

## Purpose
Unit tests for the `useFocusTooltip` composable (imported as `@/app/components/use-focus-tooltip.ts`). They pin down the behavior of a nav tooltip that opens only on keyboard focus and closes one task after the blur, never inside it. A close inside the blur makes Vuetify hand focus back to the button, which would trap Tab in the top bar.

## Key elements
- `focusEvent(focusVisible)`: test helper that builds a `FocusEvent` stub whose target is a real `<button>`. The button's `matches` is mocked so that only `:focus-visible` returns the given value.
- `useFocusTooltip` tests, run with fake timers (`vi.useFakeTimers()` in `beforeEach`, restored in `afterEach`):
  - Opens on keyboard focus (`:focus-visible`) and stays shut on pointer focus, via `openTooltipOnRealFocus`.
  - Stays shut when the event target is not an element. `document` has no `matches`.
  - `closeTooltip()` leaves `tooltipOpen` true until the timers run (`vi.runAllTimers()`), then it becomes false.
  - `canHover` is true only when `matchMedia('(hover: hover)')` matches. `matchMedia` is stubbed with `vi.stubGlobal` and restored with `vi.unstubAllGlobals()`.

## Relationships
- Uses `asStub` from `tests/support/stub.ts` to cast partial objects to `FocusEvent` and `MediaQueryList` without building full instances.
- Tests `useFocusTooltip`, which returns `tooltipOpen`, `openTooltipOnRealFocus`, `closeTooltip` and `canHover`. The composable's source is not a graph neighbor of this file.

## Notes
- The deferred close is checked by asserting the tooltip is still open right after `closeTooltip()`, and closed only after the timers run.
- The `matchMedia` stubs also provide no-op `addEventListener` and `removeEventListener`, so the composable presumably subscribes to media-query changes.
- `vi.unstubAllGlobals()` runs at the end of the test body rather than in `afterEach`, so a failing assertion would skip the cleanup.
