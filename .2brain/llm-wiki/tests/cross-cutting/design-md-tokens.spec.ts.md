---
source: tests/cross-cutting/design-md-tokens.spec.ts
generated_at: 2026-12-14T13:36:02.028228+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/design-md-tokens.spec.ts

## Purpose
A Vitest spec that keeps the colour palette documented in `DESIGN.md` identical to the theme the app actually runs on. It parses the colour-token tables in `DESIGN.md` and compares them with the `light` and `dark` themes in `src/ui/vuetify/theme.ts`.

## Key elements
- `tokensUnder(heading)`: reads `DESIGN.md` through `readRoot`, splits it on `## ` headings and picks the section whose text starts with `heading`. It then extracts table rows shaped like `` | `token-name` | `#rrggbb` | `` and returns a `{ name: colour }` record. If the section isn't found, it returns an empty record.
- `describe('DESIGN.md tokens')` with an `it.each` over two cases, "Light theme" with `light.colors` and "Dark theme" with `dark.colors`. Each case asserts two things:
  1. The parsed token list is non-empty. This stops an empty parse from passing the comparison.
  2. The parsed record `toEqual`s the theme's colours, matching on both token names and values.

## Relationships
- `scripts/css-sources.ts`: supplies `readRoot`, which this spec uses to read `DESIGN.md` from the repo root.
- `src/ui/vuetify/theme.ts`: supplies the `light` and `dark` theme objects. Their `.colors` are the source of truth that the doc must match.
- `src/modules/shop-tasks/tests/notices.spec.ts`: no direct interaction is visible in this file.

## Notes
- Only colour tokens are guarded. Typography, spacing, radii and breakpoints are not in `DESIGN.md` and are not tested. `docs/understand/design-system.md` says who owns each.
- The parser only matches rows with a lowercase-hyphenated token name in backticks and a 6-digit lowercase hex colour in backticks. Other formats, such as uppercase hex, 3-digit hex or named colours, are silently skipped. Skipped rows then show up as a mismatch against the theme.
- Section headings are matched by prefix (`startsWith`), so the heading text must begin with "Light theme" or "Dark theme".
