---
source: src/modules/tasks/schemas.ts
source_sha256: a52ee92543d4b3d7a7c3d8b9183084f59dc6c56c2ebe7e1a2b0e57cc810e51b0
context_sha256: 88e3dd0e4078bedcea0287ef4f57b8901ebbc6a464426c7958ed59210dc0e6d4
generated_at: 2026-12-14T12:59:40.803904+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/schemas.ts

## Purpose
Defines the Zod validation schema for the public contact form (`CreateContactTaskRequest`). Error messages are i18n thunks (`error: () => translate(...)`), so they resolve at parse time. Length caps come from the generated API contract constants in `@api/schemas`.

## Key elements
- `cappedText(max)` (private): returns `z.string().max(max)`. Its too-long message is `contact-page.too-long`, with `max` passed in.
- `contactSchema`: a `z.object` with these fields:
  - `name`: capped text, optional.
  - `email`: `z.email` with its own invalid-email message, plus a max length with the too-long message.
  - `subject`: capped text, min 1, with a "subject-required" message.
  - `message`: capped text, min 1, with a "message-required" message.
  - `category`: `z.enum(TaskCategory)`, optional.
  - `reference`: capped text, optional.
  - `website`: plain optional `z.string()`. It is never shown to visitors and is not validated. The form only carries it through unedited, and the backend decides what a filled value means.
- `referenceMax`: re-export of `createContactTaskBodyReferenceMax` from `@api/schemas`.

## Relationships
- `src/modules/tasks/enums.ts`: supplies `TaskCategory`, used for the `category` enum.
- `src/modules/tasks/views/Contact.vue`: the contact view reads `referenceMax` from this file, because components do not import `@api/schemas` directly. It is the form that uses the schema.
- `src/modules/tasks/tests/schemas.spec.ts`: the spec file for these schemas.
- `@/i18n` provides `translate` for the messages. `@api/schemas` provides the max-length constants.

## Notes
- Messages are lazy thunks, so they use the locale active when parsing, not the locale at import time.
- Only `email`, `subject` and `message` are required. `subject` and `message` reject empty strings, but nothing trims whitespace.
