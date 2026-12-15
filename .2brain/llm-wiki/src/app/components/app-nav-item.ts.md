---
source: src/app/components/app-nav-item.ts
source_sha256: 7f06e52c23e12b33f36b566e349f9736de7a55a8954bf4549974667eaab97c72
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:50:58.860599+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/components/app-nav-item.ts

## Purpose
Defines the `AppNavItem` interface, the shape of one navigation entry already resolved for the current visitor (translated, locale-prefixed, counted). It lives in a plain `.ts` file rather than inside a `.vue` SFC because types exported from a `.vue` file can't always be resolved by TypeScript-ESLint's type-aware rules, which produced `no-unsafe-*` noise. Per its module doc, the shape is plain data with nothing SFC-specific, so it sits in a shared `.ts` file that components import.

## Key elements
- `AppNavItem` (interface, the only export), with these fields:
  - `name: string`: route name, stable across locales; used as the render `key`.
  - `title: string`: translated label.
  - `group?: string`: translated heading of the group inside its menu. Adjacent entries (by `order`) that share a group get the heading once, above the first.
  - `to: RouteLocationRaw`: locale-prefixed destination.
  - `icon?: Component`: Lucide icon shown before the label. If absent, no icon slot is rendered.
  - `badge?: number`: live count. If `undefined`, no badge is rendered.
  - `detail?: string`: live text beside the icon of a pinned entry. If `undefined`, none is rendered.
  - `pinned?: boolean`: lifts the entry out of its section's menu onto the bar, beside the account menu.

## Relationships
No dependency-graph neighbors are listed. The file imports only the types `Component` (from `vue`) and `RouteLocationRaw` (from `vue-router`).

## Notes
- Type-only module with no runtime code; it contains only `import type` and an interface.
- The data is plain, with nothing SFC-specific, which is the reason it was moved out of a `.vue` file.
