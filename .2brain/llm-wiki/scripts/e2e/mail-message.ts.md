---
source: scripts/e2e/mail-message.ts
source_sha256: e768c869624bc2200b7c0727c516df00541003a14cf598430df02380f7b28a10
context_sha256: 1ed9bee9d8ab84ffeaa6ffdc8f001f3dd63a12f6d30156acde824545b0f250e6
generated_at: 2026-12-14T09:36:47.059796+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/mail-message.ts

## Purpose

Converts a rendered email fetched from Mailpit (the SMTP inbox used in CI) into the same shape the demo backend's outbox uses (`lines` such as `code: …` and `linkUrl: …`, plus a `token`). This lets one e2e spec run against both the demo and live profiles. It is pure and lives outside `tests/support/e2e/` so the unit suite can test the parsing without a browser. The Cypress commands that fetch from Mailpit live in `tests/support/e2e/commands.ts`.

## Key elements

- `MailedEmail` (interface): an email in the demo outbox's shape. It has `to` and `subject`, plus optional `template` and `locale` (demo profile only), `token`, `lines`, `text`, `links` and `attachments` (file names only).
- `MailpitMessage` (interface): the subset of Mailpit's `GET /api/v1/message/{ID}` response that is read: `HTML`, `Text`, `Subject` and optional `Attachments[].FileName`.
- `parseMailpitMessage(to, message)`: builds a `MailedEmail` from a Mailpit message.
  - It uses `Text`, or the visible text stripped from the HTML when `Text` is empty.
  - It looks for a standalone six-digit 2FA code and adds it as `code: <digits>`.
  - It finds the first `href` containing `#token=`, adds it as `linkUrl: <url>`, and puts the URL-decoded token in `token`.
  - It also returns every link in the body as `links`, and attachment file names only when there are any.
- `mailMentions(email, needle)`: returns whether `needle` appears in the email's `lines`, `links`, `text` or `subject`. The comparison ignores whitespace and case. Specs use it to ask the same question of both profiles.
- Internal helpers: `CODE_PATTERN`, `HREF_PATTERN`, `visibleText` (drops `<style>` blocks and tags, decodes `&amp;`, folds whitespace), `actionLink`, and `squash`.

## Relationships

- Used by the journey specs under `tests/e2e/specs/journeys/` (`ac2`, `ac21`, `ac22`, `cu1`, `cu3`, `cu16`, `in1`, `n1`, `op1`, `op17`, `op22`, `op24`, `op25`, `op30`). They read mailed codes, links, tokens and attachments from the parsed email or check it with `mailMentions`.
- Sits alongside `scripts/e2e/mail-filters.ts` in `scripts/e2e/`.

## Notes

- `lines` is always returned, but is empty when neither a code nor a token link is found.
- Only `&amp;` is decoded; the comments say this is the one entity EJS escapes that matters here.
- `template` and `locale` are never set by the parser, because an SMTP inbox doesn't know them.
- `CODE_PATTERN` only matches a six-digit number surrounded by whitespace or the string boundaries, so a code embedded in other text won't match.
- `links` lists every `href`, while `linkUrl` and `token` come only from the first link containing `#token=`.
