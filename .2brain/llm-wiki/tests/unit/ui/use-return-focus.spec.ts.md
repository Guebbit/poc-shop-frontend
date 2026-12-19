---
source: tests/unit/ui/use-return-focus.spec.ts
source_sha256: 7eaae2b81103095dab67372053bb53130df6873ca1c62df81fea500b5248576a
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:34:57.514713+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-return-focus.spec.ts

## Purpose
Vitest unit tests for the `useReturnFocus` composable (`src/ui/composables/use-return-focus.ts`). They verify that a dialog with no activator hands focus back to the control that opened it, and only if that control is still on the page.

## Key elements
- `focusedButton()` — helper that appends a `<button>` to `document.body`, focuses it, and returns it. It plays the part of the opener.
- `settle()` — helper that awaits two `nextTick()` calls. This lets the composable's watcher and its `nextTick` focus hand-back both run.
- `afterEach` — empties `document.body` with `replaceChildren()` so tests stay isolated.
- Each test creates the composable inside `effectScope().run(...)`, passing `() => open.value` as the open-state getter.
- Test cases:
  - Focus returns to the opener when `open` goes from true to false.
  - A dialog mounted already open (`open = true`) still remembers the element that held focus at setup, and returns focus to it.
  - Stopping the effect scope while the dialog is open also hands focus back.
  - If the opener has been removed from the DOM, focus is left alone and `document.activeElement` stays `document.body`.
  - If nothing held focus when the dialog opened (only an unfocused bystander button exists), there is nothing to restore and focus stays on `document.body`.

## Relationships
No graph neighbors. The file's only import from the project is `useReturnFocus`. It also uses `vitest` and Vue's `effectScope`, `nextTick` and `ref`.

## Notes
- Tests simulate Vuetify moving focus into the dialog by calling `document.body.focus()`. No real dialog component is rendered.
- Assertions rely on `document.activeElement`, so the tests need a DOM environment such as jsdom or happy-dom.
- The `settle()` helper uses two ticks because the composable's focus hand-back is deferred with its own `nextTick` after the watcher fires.
