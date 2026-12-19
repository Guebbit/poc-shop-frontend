---
source: scripts/e2e/mail-filters.ts
source_sha256: 1f07331a28729eb3bda052316451c82993278babe3c38cf7b45e3b482a7c90de
context_sha256: 79a615153e6f72d862a58eadffe42bce59356c88629c8108c6634b2eec871172
generated_at: 2026-12-19T10:51:09.273776+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/mail-filters.ts

## Purpose
Provides predicate factories ("matchers") used with `cy.emailTo(address, matches)` to pick which of an address's emails a Cypress spec means. The demo outbox records the template name and send language, while a live SMTP inbox records only the rendered message. Each matcher therefore defines a fallback for when the email lacks that data, so one spec runs on both profiles. The file is pure and lives outside `tests/support/e2e/` so unit tests can cover the rules without a browser.

## Key elements
- `byTemplate(name, liveSubject?)` – matches an email rendered from the given outbox template. If the email has no `template`, it matches when `liveSubject` is omitted, or when the subject includes `liveSubject`.
- `inLocale(tag, liveSubject?)` – matches an email sent in the given language. It compares `email.locale` when present. Otherwise it matches if `liveSubject` is omitted, or if the subject contains it.
- `mailAbout(subject, reference)` – matches an email whose subject contains `subject` (case-insensitive) and which mentions `reference`, using `mailMentions`. It behaves the same on both profiles and does not depend on which module's template sent the mail.

## Relationships
- Imports `mailMentions` and the `MailedEmail` type from `scripts/e2e/mail-message.ts`. That file defines the email shape these predicates inspect.
- The listed specs are in the module-level suites (`profile.cy.ts`, `users.cy.ts`) and the journey suites (`ac*`, `cu16`, `fr17`, `in1`, `op*`). They are the graph neighbors that depend on this file, and they use these matchers to select emails.

## Notes
- Without `liveSubject`, `byTemplate` and `inLocale` accept any live email. Pass `liveSubject` whenever the email is the proof, since the inbox may hold other mail to the same address.
- For `byTemplate`, the template check falls to the subject elsewhere (`expectMailTemplate`), so refusing every live email here would hide the one the spec is waiting for.
- `mailAbout`'s `subject` fragment must be in the language the mail was sent in.
