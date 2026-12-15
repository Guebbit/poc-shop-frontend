---
source: scripts/e2e/mail-filters.ts
source_sha256: 1f07331a28729eb3bda052316451c82993278babe3c38cf7b45e3b482a7c90de
context_sha256: 79a615153e6f72d862a58eadffe42bce59356c88629c8108c6634b2eec871172
generated_at: 2026-12-14T09:36:33.203839+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/mail-filters.ts

## Purpose
Provides matcher functions that pick out the specific email a spec means from those sent to an address. The demo outbox records the template and language of each send, while a live SMTP inbox records only the rendered message. Each matcher therefore defines what it does when the email lacks that data, so one spec runs on both profiles. The file is pure and sits outside `tests/support/e2e/` so the unit suite can test the rules without a browser.

## Key elements
- `byTemplate(name, liveSubject?)` — matches an email by outbox template name. If the email has no `template`, it matches when `liveSubject` is omitted or the subject contains it.
- `inLocale(tag, liveSubject?)` — matches an email by language. It compares `email.locale` when present. Otherwise it falls back to `liveSubject` (a fragment of the translated subject), and matches any live email if none is given.
- `mailAbout(subject, reference)` — matches on a case-insensitive subject fragment plus a mention of `reference` in the mail, using `mailMentions`. It behaves the same on both profiles and survives a sender or template moving between modules.

## Relationships
- Imports `mailMentions` and the `MailedEmail` type from `scripts/e2e/mail-message.ts`. `mailAbout` relies on `mailMentions`, and all three matchers take a `MailedEmail`.
- The Cypress specs listed as neighbors (profile, users, and the journey specs such as `ac1-lost-my-phone`, `op1-fulfill-paid-order` and `cu16-a-whole-purchase-in-italian`) are consumers. They use these matchers to select an email.

## Notes
- With a live inbox, `byTemplate` and `inLocale` match any email when `liveSubject` is omitted. The doc comments advise passing `liveSubject` whenever the mail is the proof, because the inbox may hold another mail to the same address.
- The template check otherwise falls to the subject elsewhere (`expectMailTemplate`).
- `mailAbout`'s `subject` fragment must be in the language the mail was sent in.
