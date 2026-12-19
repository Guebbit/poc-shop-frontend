---
source: src/app/components/use-focus-tooltip.ts
source_sha256: cb87d403c85fa418671a049a26c29bc3a9fda38e9d5715e9069cda439fe43d2d
context_sha256: daf244baab6a3db989b24c19d684c3b9a792d1a7b615976d44fece7de1ff3797
generated_at: 2026-12-19T10:58:27.663986+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/components/use-focus-tooltip.ts

## Purpose
A composable that manages the open state of a nav button's tooltip, driven by keyboard focus instead of `v-tooltip`'s built-in `open-on-focus`. It is shared by the icon button and the pinned button, which differ in what they show but not in how their tooltip behaves.

## Key elements
- `useFocusTooltip()`: the only function exported. It returns a `FocusTooltip` object.
- `FocusTooltip` (interface): the shape of that return value.
  - `tooltipOpen`: a `Ref<boolean>` for the `v-tooltip`'s `v-model`.
  - `canHover`: a readonly ref from `useMediaQuery('(hover: hover)')`, for the `v-tooltip`'s `open-on-hover`.
  - `openTooltipOnRealFocus(event)`: a `focus` listener. It opens the tooltip only if `event.target` is an `Element` that matches `:focus-visible`.
  - `closeTooltip()`: a `blur` listener. It sets `tooltipOpen` to false inside `setTimeout(..., 0)`.

## Relationships
- `AppNavIconButton.vue` and `AppNavPinnedButton.vue` both use this composable. They bind `tooltipOpen`, `canHover` and the two listeners to their tooltips. The module doc says these two components share it.

## Notes
- **Hover is gated on `canHover`.** A tap on a touch screen fires compatibility mouse events. A hover-opened tooltip would then stay stuck over the menu the tap just opened.
- **Opening skips Vuetify's reopen lock.** The `:focus-visible` check mirrors Vuetify's own, but it leaves out the 50 ms lock Vuetify keeps after the last close. With that lock, Tab away and Shift+Tab back inside the window would drop the reopen. The doc says this is routine under e2e CPU contention.
- **The deferred close prevents a keyboard trap.** During `blur`, `document.activeElement` is the body. If the tooltip closed synchronously, Vuetify's overlay would hand focus back to its activator, so Tab could not leave the button. After one task, focus is already on its next stop and the overlay leaves it alone. Do not make `closeTooltip` synchronous.
- The links in the source comments point at Vuetify v4.1.5. The behavior described depends on that version's overlay activator code.
