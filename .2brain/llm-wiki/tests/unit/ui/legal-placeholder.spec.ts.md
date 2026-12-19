---
source: tests/unit/ui/legal-placeholder.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T15:10:03.818679+00:00
=======
generated_at: 2026-12-19T06:47:49.487277+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/legal-placeholder.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest unit tests for the `LegalPlaceholder` molecule (`src/ui/molecules/LegalPlaceholder.vue`). The component is the unfinished-text marker on the Terms, Privacy and Legal notice pages. It renders a red "LEGAL TEXT MISSING" box that describes the absent text, followed by Latin filler. The tests check the box content per page, locale handling, accessibility semantics, and theme colour contrast.

## Key elements
- `mountPlaceholder(page, locale = 'en')` mounts the component with a `page` prop (`'terms' | 'privacy' | 'legal'`). It uses the real Vuetify instance (`@/ui/vuetify`) and a `vue-i18n` instance (non-legacy) with empty messages for the locale.
- `luminance(colour)` computes WCAG relative luminance. It widens Vuetify's short `#rgb` form to `#rrggbb` first.
- `contrast(a, b)` computes the WCAG contrast ratio of two colours.
- Test cases in `describe('LegalPlaceholder')`:
  - **Per-page title and description** (`it.each` over terms, privacy and legal): `[data-test="legal-missing"]` contains a `[lang="en"]` element reading `LEGAL TEXT MISSING`. The box text includes `[Legal text needed:` and `Provided by the user.]`.
  - **Different text per page**: terms and privacy boxes differ. The Latin `[lang="la"]` block has one `<p>` per listed topic: 6 for terms, 9 for privacy and 1 for legal. The terms Latin starts with "Lorem ipsum".
  - **Locale**: `it` gives `[Testo legale necessario:` and still shows `LEGAL TEXT MISSING`. Any other locale, such as `fr`, renders the same text as `en`.
  - **Order and a11y**: the box has `role="alert"` and appears in the HTML before `data-test="legal-lorem"`.
  - **Theme contrast** (light and dark): the Vuetify `error` colour against `on-error` must have a contrast ratio of at least 4.5.

## Relationships
- Tests `src/ui/molecules/LegalPlaceholder.vue` and reads the computed light and dark theme colours from the shared Vuetify instance in `@/ui/vuetify`.
- Graph neighbour `tests/unit/scripts/ci/known-until.spec.ts` is another unit spec in the same `tests/unit` tree. This file shows no direct import or call between the two.

## Notes
- The strings the tests look for (`data-test="legal-missing"`, `data-test="legal-lorem"`, `lang` attributes) are part of the component's test contract.
- The contrast test casts theme colour values with `String` because Vuetify types them as text, number or colour object, while the theme declares text.
- The i18n instance has empty messages, so the placeholder's text must come from outside the i18n message catalogue. The tests only show that the Italian and English variants depend on the locale code.
>>>>>>> core
