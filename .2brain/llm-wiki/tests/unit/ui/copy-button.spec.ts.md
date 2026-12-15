---
source: tests/unit/ui/copy-button.spec.ts
generated_at: 2026-12-14T15:08:03.064276+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/copy-button.spec.ts

## Purpose
Vitest unit spec for the `CopyButton.vue` molecule (`src/ui/molecules/CopyButton.vue`), an icon button that copies a single text. The clipboard is mocked, so the tests only check the button's own contract: a glyph is always rendered, the accessible name comes from the caller, and a click copies exactly the given text.

## Key elements
- `copyToClipboardMock`: a `vi.hoisted` mock that replaces `copyToClipboard` from `@guebbit/js-toolkit`. The rest of the toolkit is kept via `importOriginal`.
- `beforeAll`: calls `loadLocale('en')` so i18n is ready.
- `beforeEach`: sets a fresh Pinia, resets the mock, and makes it resolve `true`.
- `mountButton()`: mounts `CopyButton` with these inputs:
  - props `text` (`'IT60X0542811101000000123456'`), `label` (`'Copy the IBAN'`) and `failureKey` (`'generic.secret-reveal-copy-failed'`)
  - attr `data-test="copy-iban"`
  - plugins `vuetify` and `i18n`
- Test "renders an icon, named by the caller, with the caller's test hook": checks that an `svg` exists, that the `button` has `aria-label` equal to the label, and that the wrapper carries the `data-test` attribute.
- Test "copies exactly the given text on click": clicks the button, then asserts `copyToClipboardMock` was called with the IBAN text.

## Relationships
No graph neighbors. The spec is self-contained apart from its direct imports, which are not tracked as graph neighbors:
- `@/ui/molecules/CopyButton.vue`: the component under test.
- `@/ui/vuetify`: the Vuetify plugin.
- `@/i18n`: provides `i18n` and `loadLocale`.
- `@guebbit/js-toolkit`: partially mocked.

## Notes
- Only the success path is tested. The `failureKey` prop is passed, but no test makes the mock reject or return `false`, so failure handling is not covered.
- The click test returns the promise chain from `trigger('click')` rather than using `async`/`await`.
