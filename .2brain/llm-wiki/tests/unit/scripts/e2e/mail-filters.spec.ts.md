---
source: tests/unit/scripts/e2e/mail-filters.spec.ts
source_sha256: d980709f9eb7412613bf793fe52a5dd6229d0080e2089396807d172a2f566c80
context_sha256: 4b9b78f2e6175363817555037556a8825824fed663d3e63c2eb6c8c904f4d050
generated_at: 2026-12-14T15:00:03.017401+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/mail-filters.spec.ts

## Purpose
Vitest unit tests for the email-matching predicates in `scripts/e2e/mail-filters.ts`. They pin down how e2e specs pick the intended email when a mail profile may or may not record a template name or locale (for example, inbox-style emails that lack them).

## Key elements
- **`describe('byTemplate')`**: checks that `byTemplate(template, subjectFragment?)`:
  - keeps an email whose `template` equals the named one and drops emails with a different template;
  - lets through an email with no `template` (an inbox email) when no subject fragment is given;
  - when a subject fragment is given, holds a template-less email to that subject;
  - ignores the subject fragment when the email carries a `template`, and decides on the template alone.
- **`describe('inLocale')`**: checks that `inLocale(locale, subjectFragment?)`:
  - compares the email's recorded `locale` when present;
  - falls back to matching the subject fragment when no locale is recorded and a fragment is given;
  - matches a locale-less email when no fragment is given.
- **`describe('mailAbout')`**: checks that `mailAbout(subjectFragment, orderNumber)` requires both the subject fragment and the order number. The number may appear in `lines` or in the subject. A matching subject about another order is rejected, and so is a matching order number under a different subject.

## Relationships
- Imports `byTemplate`, `inLocale` and `mailAbout` from `scripts/e2e/mail-filters.ts`, the only module under test. The spec feeds those predicates plain objects shaped like `{ to, subject, template?, locale?, lines? }`.

## Notes
- The fallback behavior is deliberate: `template` and `locale` take precedence when present, and the subject fragment is used only when they are absent.
