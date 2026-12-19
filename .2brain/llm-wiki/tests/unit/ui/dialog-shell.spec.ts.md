---
source: tests/unit/ui/dialog-shell.spec.ts
generated_at: 2026-12-19T12:31:51.868965+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/dialog-shell.spec.ts

## Purpose
Vitest unit spec for `src/ui/organisms/DialogShell.vue`, the `v-dialog` wrapper that every form dialog sits in. It pins the shell's wiring: the heading id passed to the slot names the dialog, undeclared attributes reach the `v-dialog`, `fullscreen` comes from `useFullscreenDialog`, and closing returns focus to the opener. Vuetify's overlay is deliberately not under test.

## Key elements
- **`useFullscreenDialog` mock**: `vi.mock` of `src/ui/composables/use-fullscreen-dialog.ts` that returns `ref(true)`. This simulates a phone, so the binding reads `true` instead of the jsdom default of `false`.
- **`VDialogStub`**: inline stand-in for Vuetify's `v-dialog`. It declares `modelValue` and `fullscreen` props and renders its slot inline. It exposes them as `data-open` and `data-fullscreen`. Any other attribute falls through to the root element.
- **`mountShell(modelValue)`**: mounts `DialogShell` with these settings:
  - attrs `max-width`, `data-test` and `role="alertdialog"`;
  - a default slot containing `<h2 :id="params.titleId">`;
  - `VDialog` stubbed with `VDialogStub`;
  - `attachTo: document.body`, so focus can actually move.
- **`settle()`**: awaits two `nextTick`s, so the return-focus watcher and its own `nextTick` hand-back both run.
- **Tests** (`describe('DialogShell')`):
  - The dialog's `aria-labelledby` equals the id of the slot's `h2`, and that id is truthy.
  - `data-test`, `max-width` and `role` pass through to the `v-dialog`.
  - `data-fullscreen` is `"true"`.
  - Focus returns to the opener button after the dialog opens and then closes.

## Relationships
- The dependency graph lists no neighbors for this file. It imports `DialogShell.vue` and mocks the `use-fullscreen-dialog.ts` composable, but neither is a recorded graph neighbor.

## Notes
- The focus test focuses a button, opens the dialog, then calls `opener.blur()` to imitate Vuetify moving focus into the dialog. It closes the dialog and expects `document.activeElement` to be the opener.
- Each test unmounts its wrapper. `afterEach` also clears `document.body` with `replaceChildren()`, because the wrappers are attached to the document.
