---
source: tests/unit/ui/copy-button.spec.ts
generated_at: 2026-12-19T12:31:28.947596+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/copy-button.spec.ts

## Purpose
Vitest unit spec for the `CopyButton.vue` molecule (`src/ui/molecules/CopyButton.vue`), an icon button that copies a single text. The clipboard is mocked, so the tests check only the button's own contract. A glyph is always present, the accessible name comes from the caller, and a click copies exactly the given text.

## Key elements
- `copyToClipboardMock`: a `vi.hoisted` mock. `vi.mock('@guebbit/js-toolkit', ...)` uses it to replace `copyToClipboard` and keeps the rest of the toolkit through `importOriginal`.
- `beforeAll`: calls `loadLocale('en')` so i18n is ready.
- `beforeEach`: sets up a fresh Pinia, resets the mock, and makes it resolve `true`.
- `mountButton()`: mounts `CopyButton` with these props:
  - `text`: `'IT60X0542811101000000123456'`
  - `label`: `'Copy the IBAN'`
  - `failureKey`: `'generic.secret-reveal-copy-failed'`
  - It also passes the attribute `data-test="copy-iban"` and installs the `vuetify` and `i18n` plugins.
- Test 1: checks that an `svg` icon exists, that the `button` has `aria-label` "Copy the IBAN", and that the root carries the caller's `data-test`.
- Test 2: clicks the button and asserts `copyToClipboard` was called with the exact text.

## Relationships
The graph lists no neighbors, so no graph-based interactions are documented. The file imports these modules directly:
- `@/ui/molecules/CopyButton.vue`, the component under test.
- `@/ui/vuetify`, the Vuetify plugin.
- `@/i18n`, which provides `i18n` and `loadLocale`.
- `@guebbit/js-toolkit`, partly mocked.
- `pinia`.

## Notes
- The mocked resolved value is `true`. The failure path (`failureKey`) is passed as a prop but is not exercised.
- The second test returns a promise instead of using `async`/`await`.
