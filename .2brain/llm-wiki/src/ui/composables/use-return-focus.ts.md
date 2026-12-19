---
source: src/ui/composables/use-return-focus.ts
source_sha256: 7f639687f10b6c31ebd180112453958ed7e302d2f2fc6d4c3bb4d1cb93ec92d5
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:56:00.156770+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-return-focus.ts

## Purpose
A Vue composable that returns keyboard focus to the element that was focused when a dialog opened, once the dialog closes. It exists for dialogs with no `activator`: Vuetify has nothing to hand focus back to, so closing with Escape would drop focus to the page body and send keyboard users back to the top of the page.

## Key elements
- `useReturnFocus(isOpen: () => boolean): void`: the only export. `isOpen` is a getter, so it works with a model, a computed or a store flag.
- `opener`: closure variable holding the element that had focus when the dialog opened.
- `focusedControl()`: returns `document.activeElement` if it is an `HTMLElement` other than `body`, otherwise `undefined`.
- Initial check: if `isOpen()` is already true at setup (a dialog mounted with `v-if` already open), `opener` is captured immediately, because the watcher would never see that change.
- `watch(isOpen, ...)`: on open, captures the opener. On close, clears `opener` and calls `focus({ preventScroll: true })` on it inside `nextTick`, but only if `target.isConnected`.
- `onScopeDispose(...)`: does the same restore when the scope is destroyed. This covers a `v-if` dialog that is destroyed in the same update that closes it, which the watcher never sees.

## Relationships
None. The file has no dependency-graph neighbors. Its only import is `nextTick`, `onScopeDispose` and `watch` from `vue`.

## Notes
- It does nothing if nothing was focused when the dialog opened (for example a timer or a redirect opened it), or if the opener has left the page by close time.
- The `watch` uses Vue's default flush timing, which runs before the DOM update. On open, Vuetify has not yet moved focus into the dialog, so `activeElement` is still the opener.
- The restore is deferred with `nextTick` so the closing dialog no longer owns focus when it is handed back.
- The `no-floating-promises` ESLint rule is disabled on both `nextTick` calls. The file's comments say `nextTick` rejects only if its callback throws, and these callbacks cannot.
