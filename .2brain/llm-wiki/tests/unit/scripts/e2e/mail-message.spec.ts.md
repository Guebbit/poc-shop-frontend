---
source: tests/unit/scripts/e2e/mail-message.spec.ts
source_sha256: 70a7c89977ae0944144d4faa23f34ae111990b62e37ec15bc71563cfd5a55abc
context_sha256: 4588c466eb8a10f64ef73534979c8579f2c2259481d267928daf77059d6f7479
generated_at: 2026-12-14T15:00:08.781810+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/mail-message.spec.ts

## Purpose
Vitest unit tests for `scripts/e2e/mail-message.ts`. They check that a rendered email, read back from Mailpit's message shape, yields the two things an end-to-end flow needs: the six-digit code a person would type, and the exact link they would click, token included.

## Key elements
- **`describe('parseMailpitMessage')`** covers the core parsing cases:
  - A code in the HTML body becomes `lines: ['code: 482913']`, alongside `to` and `subject`.
  - A mailed link stays whole in `lines` (`linkUrl: ...`), and its `#token=` value is URL-decoded into `email.token` (`abc%2Fdef` becomes `abc/def`). Other links, such as the shop home link, are not picked as the link line.
  - When `Text` is non-empty it is preferred over `HTML`.
  - A message with neither a code nor a link gives `lines: []` and no `token`.
- **`describe('parseMailpitMessage — attachments and text')`**:
  - `Attachments[].FileName` values are listed in `attachments`, and `text` holds the visible body text.
  - Every link goes into `links`, with HTML entities decoded (`&amp;` becomes `&`).
  - An empty `Attachments` array leaves out the `attachments` key entirely.
- **`describe('mailMentions')`**:
  - Searches both an inbox-shaped mail (`text`) and an outbox-shaped mail (`lines`) for a needle.
  - Ignores whitespace, so `'TRK-4 27'` matches `TRK-42 7`.
  - Returns `false` when the needle is absent.

## Relationships
Imports `parseMailpitMessage` and `mailMentions` from `scripts/e2e/mail-message.ts`, the only module under test. It uses no mocks, only inline Mailpit-like message objects (`Subject`, `Text`, `HTML`, `Attachments`).

## Notes
- `mailMentions` accepts both shapes: inbox (`text`) and outbox (`lines`).
- Because `mailMentions` ignores whitespace, grouped references still match.
- Link expectations are exact strings: the fragment is kept percent-encoded in `lines`, and only `token` is decoded.
