---
source: src/ui/composables/use-fullscreen-dialog.ts
source_sha256: 202fbe7fd5f89ff958347ac91db49afc1016c82abe4f2217876c783cd0b9ef0f
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:55:28.955219+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-fullscreen-dialog.ts

## Purpose
A small Vue composable that centralizes the decision of when a dialog should go fullscreen. On phones, dialogs fill the screen instead of floating at a fixed `max-width`, which would cramp fields or letterbox a confirmation. Dialogs bind a single flag and never read the breakpoint themselves.

## Key elements
- `useFullscreenDialog(): Ref<boolean>` is the only export. It returns Vuetify's `useDisplay().mobile` ref. That ref is true below the `sm` breakpoint and updates reactively with the viewport.

## Relationships
No graph neighbors. It depends only on `useDisplay` from `vuetify` and the `Ref` type from `vue`. Dialog components are meant to call it and bind the result to `v-dialog`'s `:fullscreen` prop (`:fullscreen="fullscreen"`).

## Notes
- It returns Vuetify's own `mobile` ref directly, with no wrapper or custom breakpoint logic. Changing the app-wide fullscreen threshold means changing Vuetify's display configuration, not this file.
- Call it from within component `setup`, since `useDisplay()` is a Vuetify composable.
