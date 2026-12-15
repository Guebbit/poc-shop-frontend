---
source: tests/unit/ui/use-return-focus.spec.ts
generated_at: 2026-12-14T15:13:10.132443+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-return-focus.spec.ts

## Purpose
Vitest unit spec for the `useReturnFocus` composable (`src/ui/composables/use-return-focus.ts`). It verifies that a dialog without an activator hands focus back to the element that held focus when the dialog opened, and only if that element is still on the page.

## Key elements
- **`focusedButton()`**: helper that appends a `<button>` to `document.body`, focuses it, and returns it. It stands in for the opener.
- **`settle()`**: helper that awaits two `nextTick()` calls, so both the composable's watcher and its `nextTick` focus hand-back run.
- **`afterEach`**: clears the page with `document.body.replaceChildren()`.
- **Test cases** (each runs `useReturnFocus(() => open.value)` inside an `effectScope`, with `open` a `ref`):
  - Focus returns to the opener when `open` goes from true to false.
  - A dialog mounted already open (`open = true`) still remembers the opener.
  - Stopping the scope while the dialog is open also hands focus back.
  - If the opener has been removed from the DOM, focus is left alone (`document.activeElement` stays `document.body`).
  - If nothing held focus when the dialog opened (a bystander button was added but never focused), there is nothing to restore and focus stays on `document.body`.

## Relationships
Imports only `useReturnFocus` from the composable at `src/ui/composables/use-return-focus.ts` (referenced through the `@/ui/composables/use-return-focus.ts` alias), plus `vitest` and `vue` (`effectScope`, `nextTick`, `ref`). No graph neighbors.

## Notes
- The tests simulate Vuetify moving focus into the dialog by calling `document.body.focus()`. The real Vuetify component is not used.
- Tests that need the opener to be captured at open time create it before setting `open` to true. In the already-open test, the opener is created before the composable runs.
- Assertions check `document.activeElement` directly, so the tests need a DOM environment such as jsdom or happy-dom. The environment is configured elsewhere, not in this file.
