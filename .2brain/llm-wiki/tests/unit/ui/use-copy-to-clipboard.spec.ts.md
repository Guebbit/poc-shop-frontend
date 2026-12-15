---
source: tests/unit/ui/use-copy-to-clipboard.spec.ts
source_sha256: 61c5b0f139eda27d031dfa8dc0c473a6b67bf1f6fc74c307233bf48adcb17b74
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:12:07.814933+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-copy-to-clipboard.spec.ts

## Purpose
Vitest unit spec for the `useCopyToClipboard` composable (`src/ui/composables/use-copy-to-clipboard.ts`). It checks that the outcome of a copy always appears as a toast: a success message when the clipboard accepts the text, or the caller's own failure text as a danger toast when it does not.

## Key elements
- **`addMessageMock` / `copyToClipboardMock`**: `vi.fn()` mocks created via `vi.hoisted`, so they exist before the `vi.mock` factories run.
- **`vi.mock('@guebbit/vue-toolkit')`**: keeps the real module but replaces `useNotificationsStore` with a stub returning `{ addMessage: addMessageMock }`.
- **`vi.mock('@guebbit/js-toolkit')`**: keeps the real module but replaces `copyToClipboard` with `copyToClipboardMock`.
- **`beforeAll`**: loads the `en` locale with `loadLocale('en')`.
- **`beforeEach`**: clears `addMessageMock` and resets `copyToClipboardMock`.
- **`renderNothing`**: a render function that returns `null`, so the host component has nothing to draw.
- **`build()`**: mounts a throwaway component with the `i18n` plugin. Inside its `setup`, it calls `useCopyToClipboard('generic.secret-reveal-copy-failed')` and returns the resulting `copy(text)` function. It throws if `setup` did not run.
- **Tests**:
  - Success case: the clipboard mock resolves `true`. The test expects the clipboard to be called with `'req-0123456789'` and `addMessage` to be called exactly once with `enMessages.generic.copied`.
  - Failure case: the clipboard mock resolves `false`. The test expects `addMessage` to be called exactly once with `enMessages.generic['secret-reveal-copy-failed']` and `EToastType.DANGER`.

## Relationships
No graph neighbors. The file imports and exercises these modules directly:
- The `useCopyToClipboard` composable: the code under test.
- `@/i18n` (`i18n`, `loadLocale`) and the English locale messages (`@/locales/en`): supply the real English strings the toasts are compared against.
- `@guebbit/vue-toolkit` (`EToastType`, notifications store) and `@guebbit/js-toolkit` (`copyToClipboard`): external packages, partially mocked.

## Notes
- The composable has to run inside a component's `setup` because it reads injected contexts, so tests go through `build()` instead of calling it directly.
- Expected messages come from the real English locale messages, so the tests follow any wording changes there.
- The success toast is asserted with one argument (no type), while the failure toast is asserted with `EToastType.DANGER`.
