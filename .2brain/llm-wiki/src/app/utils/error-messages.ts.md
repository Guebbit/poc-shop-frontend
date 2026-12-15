---
source: src/app/utils/error-messages.ts
source_sha256: 1607e89a0dd0cd9d9e4ea7214945c0d3ca8f086764400ad838fa112337d49bbf
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:54:26.808078+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/utils/error-messages.ts

## Purpose
Decides which error-page messages may be shown as themselves and which must be replaced with one generic key. A router error's message can be free-form text (a stale chunk's URL, a caught `Error.message`). Showing it verbatim would leak implementation details into the page, the URL and Umami's pageview. This file gives a single predicate for that decision.

## Key elements
- `GENERIC_ERROR_KEY` (exported): the constant `'error-page.unexpected'`. It is the fallback key for any message that isn't recognised, including a thrown message, a fetch failure's text, a stale chunk's URL, or no message at all.
- `isKnownErrorMessage(message: string): boolean` (exported): returns `true` only if `message` starts with an allowed dictionary namespace prefix.
- `KNOWN_ERROR_MESSAGE_PREFIXES` (module-private): the allowed namespaces, `'error-page.'` and `'navigation.'`.

## Relationships
The module has no imports and no graph neighbors. Its doc comment says it exists so that the Error page and the router's error handler share one predicate and agree on what counts as a "known" message.

## Notes
- The check is a plain `startsWith` on the prefixes. It does not check that the key exists in the dictionary. Any string beginning with `error-page.` or `navigation.` counts as known.
- To allow another dictionary namespace, add its prefix to `KNOWN_ERROR_MESSAGE_PREFIXES`.
- The caller is responsible for substituting `GENERIC_ERROR_KEY` when the predicate returns `false`. The predicate only answers yes or no.
