---
source: src/ui/composables/use-return-focus.ts
source_sha256: 7f639687f10b6c31ebd180112453958ed7e302d2f2fc6d4c3bb4d1cb93ec92d5
context_sha256: 059aebf2d5371d08cd16ec9d74720498d8f3171b5facdd2e235ec3375f4584f1
generated_at: 2026-12-14T13:26:07.268349+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-return-focus.ts

## Purpose
A Vue composable that returns keyboard focus to the element that held it before a dialog opened, once the dialog closes. It exists for dialogs with no `activator`: Vuetify has nothing to hand focus back to, so closing with Escape would drop focus to the page body and send keyboard users back to the top of the page.

## Key elements
- `useReturnFocus(isOpen: () => boolean): void`: the only export. `isOpen` is a getter, so it works with a model, a computed or a store flag.
  - Remembers the focused element (the "opener") when the dialog opens.
  - Refocuses the opener after the dialog closes.
- `focusedControl()` (internal): returns `document.activeElement` if it is an `HTMLElement` and not `body`. Otherwise it returns `undefined`.
- `watch(isOpen, ...)`: on open, it records the opener. On close, it clears the opener and, after `nextTick`, calls `focus({ preventScroll: true })` on it.
- `onScopeDispose(...)`: does the same refocus when the owning scope is destroyed.

## Relationships
- `src/ui/organisms/DialogHost.vue` is the neighbor in the dependency graph. The file itself shows no code that references it. It is presumably a consumer of this composable.

## Notes
- **Initial state:** if the dialog is already open when the composable runs (for example, mounted with `v-if`), the opener is captured immediately. The watcher would never fire for that case.
- **`v-if` teardown:** a dialog mounted with `v-if` is destroyed in the same update that closes it, so the watcher never sees the close. The `onScopeDispose` hook covers that case.
- **Timing:** the default `watch` flush runs before the DOM update. On open, `activeElement` is therefore still the opener, because Vuetify hasn't moved focus yet. On close, `nextTick` ensures the closing dialog no longer owns focus.
- **No-op cases:** nothing happens if nothing was focused when the dialog opened, or if the opener is no longer connected (`isConnected`).
- The `no-floating-promises` ESLint rule is disabled on both `nextTick` calls, with the reason that the callback cannot throw.
