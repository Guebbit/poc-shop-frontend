---
source: scripts/e2e/mail-filters.ts
<<<<<<< HEAD
source_sha256: 1f07331a28729eb3bda052316451c82993278babe3c38cf7b45e3b482a7c90de
context_sha256: 79a615153e6f72d862a58eadffe42bce59356c88629c8108c6634b2eec871172
generated_at: 2026-12-14T09:36:33.203839+00:00
=======
generated_at: 2026-12-19T06:02:26.043151+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/mail-filters.ts

## Purpose
<<<<<<< HEAD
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
=======
Provides matcher functions that choose which of an address's emails a spec means, for use as the `matches` argument of `cy.emailTo(address, matches)`. The demo outbox records a send's template and language, but a live SMTP inbox only has the rendered message. Each matcher therefore defines what it does when that metadata is missing, so one spec can run on both profiles. The file is pure and sits outside `tests/support/e2e/` so the unit suite can test the rules without a browser.

## Key elements
- `byTemplate(name, liveSubject?)` returns a predicate on a `MailedEmail`.
  - If the email has a `template`, it matches when the template equals `name`.
  - If not (a live inbox email), it matches when `liveSubject` is omitted or the subject contains it.
- `inLocale(tag, liveSubject?)` returns a predicate with the same shape, keyed on `email.locale`.
  - With a locale, it must equal `tag`.
  - Without one, the subject must contain `liveSubject`, or the email matches if none is given.
- `mailAbout(subject, reference)` returns a predicate that matches when the subject contains `subject` (case-insensitive) and `mailMentions(email, reference)` is true. It works the same on both profiles and survives a sender or template moving between modules.

## Relationships
- Imports `mailMentions` and the `MailedEmail` type from `scripts/e2e/mail-message.ts`.
- `tests/support/e2e/commands.ts` is a graph neighbor. The file's header comment names `cy.emailTo` as the consumer of these matchers.
- The Cypress specs listed as neighbors use these matchers to pick emails. They are the profile and users specs, and the journey specs `ac1`, `ac2`, `ac13`, `ac21`, `ac22`, `ac24` and `in1`.
- `tests/unit/scripts/e2e/mail-filters.spec.ts` is the unit test that pins the matching rules.

## Notes
- With `byTemplate` and `inLocale`, a live email with no `liveSubject` always matches. A filter that rejected every live email would hide the one the spec is waiting for.
- Pass `liveSubject` whenever the mail is the proof of the test. Otherwise another mail to the same address in the inbox would match.
- For `byTemplate`, the template check on live mail is otherwise handled by the subject elsewhere (`expectMailTemplate`).
- For `mailAbout`, `subject` must be in the language the mail was sent in.
>>>>>>> core
