---
source: tests/unit/ui/use-theme-color-meta.spec.ts
source_sha256: 8114af9c28245323f6eed87cf09e033b9f01e60f05412cc731ce0f684e3c367f
context_sha256: 75526e80d6a0f1aebce574dc6fa9f6cbbec2bd4078a19bf3474f851e43422c90
generated_at: 2026-12-19T12:35:27.343187+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-theme-color-meta.spec.ts

## Purpose
Vitest unit spec for the `useThemeColorMeta` composable. It checks that the composable writes the active Vuetify theme's surface colour into the page's `theme-color` meta tags. Switching themes updates those tags, so a forced theme reaches the browser address bar.

## Key elements
- `Probe`: a test component whose `setup()` calls `useThemeColorMeta()` and stores `useTheme()` in the module-level `controller`. It renders nothing (`renderNothing`).
- `mountProbe()`: mounts `Probe` under a real `createVuetify` instance. The instance uses the app's `light` and `dark` themes and `variations`, with `defaultTheme: 'light'`.
- `contents()`: returns the `content` attribute of every `meta[name="theme-color"]` element.
- Test 1: the head starts with two `theme-color` tags (light and dark `prefers-color-scheme` media), both set to `#000000`.
  - After mount, both tags equal `light.colors.surface`.
  - After `controller.change('dark')` and `nextTick()`, both equal `dark.colors.surface`.
- Test 2: with no `theme-color` tags on the page, mounting leaves `contents()` as `[]`.
- `afterEach`: clears `document.head` and resets `controller`.

## Relationships
- The graph neighbour `tests/unit/scripts/pairing/spec-identity.spec.ts` is not imported or referenced in this file's content. No direct interaction is visible.

## Notes
- It uses a real Vuetify instance rather than a mock, so the expected values come from the app's actual theme definitions.
- Both tags receive the same colour, the active theme's surface, whatever their `media` attribute says.
- Each test unmounts its wrapper explicitly.
