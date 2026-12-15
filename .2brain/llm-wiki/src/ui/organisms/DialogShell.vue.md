---
source: src/ui/organisms/DialogShell.vue
source_sha256: 7e20919239a19c16b0b1173d3003c8886c01770e0b478401af6dec587f3cd0a7
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:31:16.706731+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/DialogShell.vue

## Purpose
A thin wrapper around `v-dialog` that every form or step dialog sits in. It makes the dialog fullscreen on a phone, names it by its own heading for assistive tech, and returns focus to the opener when it closes. It renders no markup of its own. The caller supplies the `v-card` and its content.

## Key elements
- **`v-model` (`isOpen`)**: required two-way boolean (`defineModel<boolean>`) for whether the dialog is open. It is bound to the inner `v-dialog`.
- **Default slot**: receives a `titleId` prop. The caller puts it on the dialog's heading so the dialog is announced by its title.
- **`titleId`**: generated with Vue's `useId()`. It is bound to `aria-labelledby` on the `v-dialog` and passed to the slot as `title-id`.
- **`fullscreen`**: from `useFullscreenDialog()` (`src/ui/composables/use-fullscreen-dialog.ts`). It is bound to the `v-dialog`'s `fullscreen` prop, which is on for a phone.
- **`useReturnFocus(() => isOpen.value)`**: from `src/ui/composables/use-return-focus.ts`. It hands focus back to the control that opened the dialog once the dialog closes.

## Relationships
The graph lists no neighbors. The file imports two composables, `use-fullscreen-dialog` and `use-return-focus`, and uses the `v-dialog` component, which is Vuetify-style. Callers fill the default slot.

## Notes
- Attributes the shell doesn't declare (for example `max-width`, `data-test`, `role`, `persistent`, `aria-describedby`) fall through to the `v-dialog`.
- The caller must put `titleId` on a heading, or `aria-labelledby` points at nothing.
- Because the shell renders only `v-dialog` and the slot, the DOM structure inside the dialog is entirely the caller's.
