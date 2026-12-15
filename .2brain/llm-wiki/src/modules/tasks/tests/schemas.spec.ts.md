---
source: src/modules/tasks/tests/schemas.spec.ts
source_sha256: 1841a1d93ecc582dc43fc3e2a8a3230e760f8a93629d0ab997e95bf9edafe4c0
context_sha256: 4fa758ae3d722c4376feab95363bd8c3268c7de81c81d662fd0599fd4267b0f3
generated_at: 2026-12-14T13:02:43.178995+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/schemas.spec.ts

## Purpose
Vitest spec for `contactSchema`, the validation schema behind the public contact form in `src/modules/tasks/schemas.ts`. It checks the form's field limits against the API contract, so a contract change moves the tests along with the form.

## Key elements
- `validMessage`: a baseline valid payload (`email`, `subject`, `message`). Tests spread it and change one field.
- `accepts a minimal valid message`: `safeParse` on `validMessage` succeeds.
- `caps %s at the contract maximum` (`it.each` over `name`, `subject`, `message`, `reference`): for each field, a string of exactly the max length passes and one character more fails. The maxima are `createContactTaskBodyNameMax`, `createContactTaskBodySubjectMax`, `createContactTaskBodyMessageMax` and `createContactTaskBodyReferenceMax`, imported from `@api/schemas`.
- `accepts a one-character message, as the contract does`: a message of `'?'` passes.
- `rejects an empty message with the required-message key`: an empty `message` fails. The first issue's message is `'contact-page.message-required'`, which looks like an i18n key.

## Relationships
- Imports `contactSchema` from `../schemas` (`src/modules/tasks/schemas.ts`), the only schema under test.
- Imports the `create*Max` constants from `@api/schemas`, the API contract, instead of hard-coding limits.

## Notes
- The tests assume the form's caps match the contract. A mismatch in either direction fails the boundary tests.
- The minimum-length test (one character passes) mirrors the contract. The form has no stricter minimum than the API.
- The empty-message test asserts an i18n key rather than display text, so the schema returns a translation key.
