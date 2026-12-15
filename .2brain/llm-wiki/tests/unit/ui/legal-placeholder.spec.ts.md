---
source: tests/unit/ui/legal-placeholder.spec.ts
generated_at: 2026-12-14T15:10:03.818679+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/legal-placeholder.spec.ts

## Purpose
Vitest unit tests for the `LegalPlaceholder` molecule (`src/ui/molecules/LegalPlaceholder.vue`), the red "legal text missing" marker shown on the Terms, Privacy and Legal notice pages. The tests check the box's wording, localisation, accessibility role, ordering relative to the Latin filler, and the contrast of the theme's error colours.

## Key elements
- `mountPlaceholder(page, locale = 'en')` mounts `LegalPlaceholder` with the `page` prop (`'terms' | 'privacy' | 'legal'`). It installs the real Vuetify instance and a `vue-i18n` instance (`legacy: false`) whose messages for that locale are empty.
- `luminance(colour)` computes WCAG relative luminance for a hex colour. It first widens the short `#rgb` form that Vuetify emits for black or white text.
- `contrast(a, b)` returns the WCAG contrast ratio of two colours.
- Test cases in `describe('LegalPlaceholder')`:
  - **Title and description per page:** for each of the three pages, the `[data-test="legal-missing"]` box contains a `[lang="en"]` title `LEGAL TEXT MISSING`, plus text containing `[Legal text needed:` and `Provided by the user.]`.
  - **Per-page content:** terms and privacy show different box text and different Latin text. The `[lang="la"] p` paragraph counts are 6 for terms, 9 for privacy and 1 for legal. The first terms paragraph starts with `Lorem ipsum`.
  - **Locale:** `it` produces `[Testo legale necessario:` while still showing `LEGAL TEXT MISSING`. `fr` produces text identical to `en`.
  - **Order and role:** the box has `role="alert"` and appears in the HTML before `data-test="legal-lorem"`.
  - **Theme contrast:** for the `light` and `dark` themes, the Vuetify `error` colour against `on-error` must have a contrast ratio of at least 4.5.

## Relationships
It has no graph neighbours. It imports and exercises `@/ui/molecules/LegalPlaceholder.vue` and the shared Vuetify instance from `@/ui/vuetify`, and reads the computed theme colours from that instance.

## Notes
- The messages object is empty, so the component's Italian and English text must come from the component itself and not from the i18n message catalogue. Unsupported locales such as `fr` fall back to English.
- The contrast test reads `vuetify.theme.computedThemes` and relies on the theme declaring colours as text (`String(...)`). The `luminance` helper handles only `#rgb` and `#rrggbb` forms.
