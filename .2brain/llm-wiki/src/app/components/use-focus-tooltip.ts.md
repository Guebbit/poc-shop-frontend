---
source: src/app/components/use-focus-tooltip.ts
generated_at: 2026-12-14T09:51:09.006774+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/components/use-focus-tooltip.ts

## Purpose
A Vue composable that manages the open state of a nav button's tooltip, driven by keyboard focus instead of `v-tooltip`'s built-in `open-on-focus` wiring. It exists so the icon button and the pinned button, which differ in what they display but not in tooltip behavior, share one implementation.

## Key elements
- `useFocusTooltip()`: returns a `FocusTooltip` object. Takes no arguments.
- `FocusTooltip` (interface): the return shape.
  - `tooltipOpen`: `Ref<boolean>`, bound to the `v-tooltip`'s `v-model`.
  - `canHover`: readonly ref from `useMediaQuery('(hover: hover)')`, bound to `open-on-hover`.
  - `openTooltipOnRealFocus(event)`: `focus` listener. Sets `tooltipOpen` to true only if the event target is an `Element` matching `:focus-visible`.
  - `closeTooltip()`: `blur` listener. Sets `tooltipOpen` to false inside a `setTimeout(..., 0)`.

## Relationships
- `AppNavIconButton.vue` and `AppNavPinnedButton.vue` are the two consumers named in the module doc. They share this composable for tooltip behavior.

## Notes
- **Hover is gated on device capability.** A tap fires compatibility mouse events. On touch screens, a hover-opened tooltip would stay stuck over the menu the tap just opened. `canHover` prevents this. The hover check comes from `useMediaQuery` (`@/ui/composables/use-media-query.ts`).
- **Open path skips Vuetify's reopen lock.** It mirrors Vuetify's `:focus-visible` check but not the 50 ms lock after the last close. With that lock, Tab away and Shift+Tab back within the window would drop the reopen. This is routine under e2e CPU contention.
- **The deferred close avoids a keyboard trap.** During a `blur` event, `document.activeElement` is the body. On closing, Vuetify's overlay returns focus to its activator if it finds the body focused and was opened from that activator. A synchronous close would therefore pull focus back and Tab could not leave the button. Deferring one task lets focus reach its next stop first. Don't make the close synchronous.
