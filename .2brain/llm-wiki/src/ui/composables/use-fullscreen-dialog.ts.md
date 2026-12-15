---
source: src/ui/composables/use-fullscreen-dialog.ts
source_sha256: 202fbe7fd5f89ff958347ac91db49afc1016c82abe4f2217876c783cd0b9ef0f
context_sha256: 41c6a64a201ba468e9c2b0db9bad6c8b7284ae75310e9be788c625a38350a328
generated_at: 2026-12-14T13:25:15.234311+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-fullscreen-dialog.ts

## Purpose
Provides a single shared flag that tells dialogs whether to go fullscreen. On a phone-sized viewport, dialogs fill the screen instead of floating at a fixed `max-width`, which would cramp fields or letterbox a confirmation. A dialog binds `:fullscreen="fullscreen"` and never reads the breakpoint itself.

## Key elements
- `useFullscreenDialog(): Ref<boolean>`: the only export. It returns Vuetify's `useDisplay().mobile` ref. The ref is true below the `sm` breakpoint and updates as the viewport changes. Bind it to `v-dialog`'s `:fullscreen`.

## Relationships
- Depends on Vuetify's `useDisplay`. Its `mobile` flag comes from the app's Vuetify display configuration, which is presumably where `src/ui/vuetify/breakpoints.ts` comes in. This file doesn't import that module directly. It only calls `useDisplay()`.

## Notes
- The function returns Vuetify's own ref and doesn't wrap or derive a new one. The meaning of "mobile" is therefore set by Vuetify's display and breakpoint settings, not by this file.
