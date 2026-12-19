---
source: tests/unit/ui/legal-placeholder.spec.ts
source_sha256: 7b185b06530a8c32ac05029f61b4541994e917e9713d3335d3fb47dd93300765
context_sha256: 5c9c1d2fda4161c4a08af5a8c0e2d1a72a4024ef0c934ed3635dca8bc6fb933d
generated_at: 2026-12-19T12:33:10.928508+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/legal-placeholder.spec.ts

## Purpose
Vitest unit tests for the `LegalPlaceholder` molecule (`src/ui/molecules/LegalPlaceholder.vue`). The component is the unfinished-text marker on the Terms, Privacy and Legal notice pages: a red box saying the legal text is missing and describing it, followed by Latin filler. The tests cover the box's content per page, language handling, accessibility role and theme contrast.

## Key elements
- `mountPlaceholder(page, locale = 'en')` mounts the component with a `page` prop (`'terms' | 'privacy' | 'legal'`). It installs the real Vuetify instance (`@/ui/vuetify`) and a vue-i18n instance (non-legacy) with the given locale and empty messages.
- `luminance(colour)` computes WCAG relative luminance. It first widens Vuetify's short `#rgb` form to `#rrggbb`.
- `contrast(a, b)` returns the WCAG contrast ratio of two colours.
- Test cases:
  - Each page's box (`[data-test="legal-missing"]`) has an English `[lang="en"]` title "LEGAL TEXT MISSING". Its text contains `[Legal text needed:` and `Provided by the user.]`.
  - Terms and privacy describe different text. The `[lang="la"]` Latin block has 6 paragraphs for terms, 9 for privacy and 1 for legal. The first Latin paragraph starts with "Lorem ipsum".
  - With locale `it`, the description is Italian (`[Testo legale necessario:`) and the title stays "LEGAL TEXT MISSING". Locale `fr` gives the same text as `en`.
  - The box has `role="alert"` and appears in the HTML before `data-test="legal-lorem"`.
  - For the `light` and `dark` Vuetify themes, `error` against `on-error` has a contrast ratio of at least 4.5.

## Relationships
- The neighbor `tests/unit/scripts/ci/known-until.spec.ts` is a sibling unit test. This file has no direct code dependency on it.

## Notes
- The contrast test reads colours from the computed themes and coerces them with `String`, because Vuetify types colours loosely.
- Locale fallback is checked only by comparing rendered text: `fr` equals `en`, and `it` gets its own text.
