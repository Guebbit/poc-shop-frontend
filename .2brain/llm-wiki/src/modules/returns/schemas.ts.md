---
source: src/modules/returns/schemas.ts
source_sha256: 8e5df04714c53edebbea36d9960a085524bda38f000477da91c29771548e4924
context_sha256: 82fd1f29251261d2bba178e8adcb465deb2348fd2984649dec9e20eb8b674c10
generated_at: 2026-12-14T12:36:41.191455+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/schemas.ts

## Purpose
Zod field schemas for the returns forms. Error messages are i18n thunks (`error: () => translate(...)`), so they resolve at parse time. Length caps come from the generated contract constants in `@api/schemas`. Each form composes these fields with its own reactive rules, such as the reason list and the picked lines.

## Key elements
- `DECLINE_REASONS`: the `ReturnDeclineReason` enum values, in the order the select lists them.
- `declineReasonSchema`: a required string that must be one of `DECLINE_REASONS`. The user picks it and never types it. The error key is `return-staff-actions.error-reason-required`.
- `declineMessageSchema`: a trimmed string, capped at `declineReturnBodyMessageMax`. It may be empty.
- `closeNoteSchema`: a trimmed optional note for closing a return by hand, capped at `closeReturnBodyNoteMax`.
- `cancelNoteSchema`: a trimmed optional note for canceling an approved return, capped at `cancelReturnBodyNoteMax`.
- `returnNoteSchema`: the buyer's trimmed optional note on a return request, capped at `createReturnBodyNoteMax`. Its error key is `returns-request.error-note-too-long`.
- Re-exports `cancelNoteMax`, `closeNoteMax`, `declineMessageMax` and `returnNoteMax`, which are aliases of the contract's `*BodyNoteMax` and `*BodyMessageMax` constants.

## Relationships
- `src/modules/returns/domain/enums.ts`: supplies `ReturnDeclineReason`, which defines `DECLINE_REASONS` and the allowed set for `declineReasonSchema`.
- `src/modules/returns/components/ReturnRequestForm.vue`: the buyer-facing form. It presumably uses `returnNoteSchema` and `returnNoteMax`.
- `src/modules/returns/components/ReturnStaffActions.vue`: the staff-facing form. It presumably uses the decline, close and cancel schemas and their max constants. The `return-staff-actions.*` error keys match this component.
- `src/modules/returns/tests/schemas.spec.ts`: the spec for this file.

## Notes
- `declineMessageSchema` does not enforce "message required when the code is `other`". That rule depends on the other field, so the form adds it.
- Components do not import `@api/schemas` directly. The aliased re-exports are how views read the bounds, for example to show a counter.
- The close and cancel schemas share the same error key, `return-staff-actions.error-note-too-long`, each with its own `max`.
- `declineMessageSchema` uses the key `return-staff-actions.error-reason-too-long`, even though it validates the message field.
