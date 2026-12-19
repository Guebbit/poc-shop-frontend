---
source: tests/unit/app/use-focus-tooltip.spec.ts
generated_at: 2026-12-19T12:16:35.711594+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/use-focus-tooltip.spec.ts

## Purpose
Unit tests for the `useFocusTooltip` composable. They pin down the behavior of a nav tooltip: it opens on keyboard focus only, and it closes one task after the blur rather than inside it. A close inside the blur makes Vuetify hand focus back to the button, which would stop Tab from leaving the top bar.

## Key elements
- `focusEvent(focusVisible)`: test helper. It builds a `FocusEvent` stub whose target is a real `<button>`. `matches` is spied so that `:focus-visible` returns the given value.
- `beforeEach` / `afterEach`: switch to fake timers and back to real timers.
- Test "opens on a keyboard focus and stays shut on a pointer focus": `openTooltipOnRealFocus` sets `tooltipOpen` to true only when the target matches `:focus-visible`.
- Test "stays shut when the focus target is not an element": a `document` target, which has no `matches`, leaves `tooltipOpen` false.
- Test "closes after the blur has finished, not during it": `closeTooltip()` leaves `tooltipOpen` true until `vi.runAllTimers()` runs, then it becomes false.
- Test "lets hover open the tooltip only where the device can hover": stubs the global `matchMedia`. `canHover` is true when `(hover: hover)` matches and false when nothing matches. It restores globals with `vi.unstubAllGlobals()`.

## Relationships
- Tests the `useFocusTooltip` composable, imported through the `@/app/components/use-focus-tooltip.ts` alias. It uses the `tooltipOpen`, `openTooltipOnRealFocus`, `closeTooltip` and `canHover` members.
- Imports `asStub` from `tests/support/stub.ts` to build partial `FocusEvent` and `MediaQueryList` objects without full implementations.

## Notes
- The close-after-blur test depends on fake timers. Closing is deferred, not synchronous.
- The `matchMedia` stubs provide no-op `addEventListener` and `removeEventListener`, which suggests the composable subscribes to media-query changes.
- `vi.unstubAllGlobals()` is called at the end of the hover test body, not in `afterEach`. If an assertion fails first, the stub may leak into later tests.
