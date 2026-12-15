---
source: tests/unit/ui/dialog-shell.spec.ts
source_sha256: b4eb2af4b39374371442cb7247df1a7d28c5cfc506ca26e66d0eaad19ca96a5a
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:08:38.898694+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/dialog-shell.spec.ts

## Purpose
Vitest unit spec for `DialogShell.vue`, the `v-dialog` wrapper that all form dialogs sit in. It pins the shell's wiring (accessible naming, attribute passthrough, fullscreen binding, focus return) rather than Vuetify's overlay behavior, so `v-dialog` is replaced with an inline stub.

## Key elements
- **`vi.mock('@/ui/composables/use-fullscreen-dialog.ts')`**: makes `useFullscreenDialog` return `ref(true)` (a "phone"), so the fullscreen binding is visibly `true` instead of jsdom's default `false`.
- **`VDialogStub`**: stand-in for `v-dialog`. It declares `modelValue` and `fullscreen` props, renders its slot inline, and exposes them as `data-open` and `data-fullscreen`. Everything else falls through as attributes.
- **`mountShell(modelValue)`**: mounts `DialogShell` with attrs (`max-width`, `data-test`, `role="alertdialog"`) and a default slot containing `<h2 :id="params.titleId">`. It stubs `VDialog` and attaches to `document.body` so focus can move.
- **`settle()`**: awaits two `nextTick`s so the return-focus watcher and its deferred hand-back both run.
- **Tests**:
  - The dialog's `aria-labelledby` equals the id of the heading that received the slot's `titleId`.
  - Undeclared attributes (`data-test`, `max-width`, `role`) reach the `v-dialog`.
  - `data-fullscreen` is `"true"`, taken from `useFullscreenDialog`.
  - After opening and then closing, focus returns to the element that was focused before opening.

## Relationships
- No graph neighbors are listed, so no dependency-graph relationships are recorded for this file.

## Notes
- The focus test focuses an opener button, opens the dialog, then calls `opener.blur()` to simulate Vuetify moving focus into the dialog. It asserts `document.activeElement` is the opener after closing.
- `afterEach` clears `document.body`, and each test unmounts its wrapper.
