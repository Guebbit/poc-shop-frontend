---
source: src/ui/composables/use-theme-color-meta.ts
source_sha256: 8d972be0e0d785dc196373dca1273e00bc8aa87b7771ae2b855fb4752268336d
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:26:44.919479+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-theme-color-meta.ts

## Purpose
Keeps the browser's address-bar colour in sync with the app's active Vuetify theme. `index.html` ships a `theme-color` pair keyed to `prefers-color-scheme`. That pair is correct before the app boots and for the `system` theme. It is wrong when a visitor forces dark on a light OS, or light on a dark OS. This composable fixes that case.

## Key elements
- **`useThemeColorMeta(): void`** is the only export. It calls Vuetify's `useTheme()` and sets up a `watch` on `theme.global.current.value.colors.surface`.
  - `surface` is the app bar's colour. Vuetify has already resolved `system` to light or dark by the time it reads it.
  - The watcher runs immediately and again on every change. Each time, it sets the `content` attribute of every `<meta name="theme-color">` in the document to the new colour.
  - It does nothing if `surface` is not a string. Vuetify colour values can also be number, RGB or HSV, but the theme file declares hex strings.

## Relationships
No graph neighbors. It depends only on `vue` (`watch`) and `vuetify` (`useTheme`). At runtime it writes to the document's `theme-color` meta tags through the DOM.

## Notes
- Call it once, where the app shell mounts.
- It overwrites all `theme-color` meta tags with the same value. That includes both tags of a light/dark media-query pair, so after it runs the browser sees one colour whatever the OS scheme.
- It uses `Array.from(document.querySelectorAll(...))` instead of spread. The project's TS `lib` has `"DOM"` without `"DOM.Iterable"`, so a `NodeList` is not iterable. An eslint-disable comment for `unicorn/prefer-spread` records this.
