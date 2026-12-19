---
source: tests/cross-cutting/design-md-tokens.spec.ts
generated_at: 2026-12-19T12:00:19.921928+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/design-md-tokens.spec.ts

## Purpose
A Vitest spec that keeps the colour palette documented in `DESIGN.md` equal to the theme the app actually runs on (`light` / `dark` in `src/ui/vuetify/theme.ts`). It stops the documentation and the code from drifting apart.

## Key elements
- `tokensUnder(heading)`: reads `DESIGN.md` via `readRoot`, splits it on `## ` headings, and takes the section whose text starts with `heading`. It parses Prettier-padded table rows of the form ``| `token-name` | `#rrggbb` |`` and returns a token-name-to-colour record. A missing section gives an empty record.
- `describe('DESIGN.md tokens')` with an `it.each` over two cases, `'Light theme'` with `light.colors` and `'Dark theme'` with `dark.colors`. Each case asserts two things:
  1. The parsed table is not empty. Without this, an empty parse could still pass the comparison.
  2. The parsed table `toEqual`s the theme's colours, so names and values must both match exactly.

## Relationships
- `scripts/css-sources.ts`: provides `readRoot`, which this spec uses to load `DESIGN.md` from the repo root.
- `src/ui/vuetify/theme.ts`: provides the `light` and `dark` theme objects. Their `.colors` are the source of truth the docs are compared against.
- `src/modules/shop-tasks/tests/notices.spec.ts`: no interaction is visible in this file.

## Notes
- Only colour tokens are guarded. Typography, spacing, radii and breakpoints are not in `DESIGN.md` and are not tested. `docs/understand/design-system.md` says who owns each.
- Section matching uses `startsWith(heading)`, and rows must match the regex exactly. Token names must be lowercase letters and hyphens. Colours must be 6-digit lowercase hex. Rows that don't fit that shape are silently skipped, and then show up as a mismatch against the theme.
- Because of `toEqual`, any colour in the theme but missing from `DESIGN.md` (or the reverse) fails the test.
