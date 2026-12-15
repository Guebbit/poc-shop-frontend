---
source: tests/unit/ui/use-theme-color-meta.spec.ts
source_sha256: 8114af9c28245323f6eed87cf09e033b9f01e60f05412cc731ce0f684e3c367f
context_sha256: 75526e80d6a0f1aebce574dc6fa9f6cbbec2bd4078a19bf3474f851e43422c90
generated_at: 2026-12-14T15:13:41.507845+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-theme-color-meta.spec.ts

## Purpose
Vitest unit spec for the `useThemeColorMeta` composable. It verifies that the composable writes the active Vuetify theme's surface colour into the page's `theme-color` meta tags, and updates them when the theme changes, so a forced theme is reflected in the browser's address bar.

## Key elements
- `Probe` — a render-nothing component whose `setup()` calls `useThemeColorMeta()` and stores `useTheme()` in the module-level `controller`, so tests can switch themes.
- `mountProbe()` — mounts `Probe` with a real `createVuetify` instance built from the app's `light`, `dark` and `variations` (default theme `light`).
- `contents()` — returns the `content` attribute of every `meta[name="theme-color"]` in the document.
- Test 1: with two `theme-color` tags (light and dark `prefers-color-scheme` media) preset to `#000000`, mounting sets both to `light.colors.surface`. After `controller.change('dark')` and `nextTick()`, both equal `dark.colors.surface`.
- Test 2: with no `theme-color` tag, mounting leaves the page with none (the composable does nothing).
- `afterEach` — empties `document.head` and clears `controller`.

## Relationships
- The neighbor `tests/unit/scripts/pairing/spec-identity.spec.ts` is related only through the dependency graph. This file has no visible interaction with it.

## Notes
- Both tags receive the same surface colour, regardless of their `media` attribute.
- The test awaits `controller.change('dark')` and then `nextTick()`, because the tag update follows the theme change reactively.
- The expected colours come from the app's real theme definitions (`light`, `dark`, `variations`) rather than hard-coded values.
