---
source: src/ui/composables/use-copy-to-clipboard.ts
source_sha256: 6ddb73ec2a3d2692a69c1365d3ef41b185ca11d62f98e35b328be8241ff06b4e
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:25:03.761403+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-copy-to-clipboard.ts

## Purpose
A Vue composable that copies a text to the clipboard and always tells the user the outcome with a toast: a success message or a danger-styled failure message. It exists so a visitor who believes they copied something (a one-time secret, a bank reference, a long request id) and did not is never left unaware. The failure is as loud as the success.

## Key elements
- `useCopyToClipboard(failureKey)`: the only export. It takes the locale key of the failure toast, which should be worded for what is being copied. It returns an async function `(text: string) => Promise<void>`.
  - The returned function calls `copyToClipboard(text)` from `@guebbit/js-toolkit`.
  - If the copy succeeded, it adds a toast with the `generic.copied` translation.
  - If the copy failed, it adds a toast with the translation of `failureKey` and type `EToastType.DANGER`.

## Relationships
No graph neighbors. It depends on external packages only:
- `vue-i18n`: `useI18n().t` translates both toast messages.
- `@guebbit/js-toolkit`: `copyToClipboard` does the copy. It tries the async Clipboard API first and falls back to a hidden textarea with `execCommand('copy')` if that API is missing. It never rejects and resolves `false` on failure.
- `@guebbit/vue-toolkit`: `useNotificationsStore().addMessage` shows the toast, and `EToastType` supplies the `DANGER` type.

## Notes
- Call it during a component's `setup`. It reads the i18n and notification contexts when called, so it can't be used from arbitrary async code.
- The success text is the shared key `generic.copied`. Only the failure key is caller-supplied.
- The browser can still refuse the async Clipboard API, for example on a denied permission or in a non-secure embed. This case surfaces as the failure toast, not as an error.
- The returned promise always resolves, and the outcome is only reported through the toast.
