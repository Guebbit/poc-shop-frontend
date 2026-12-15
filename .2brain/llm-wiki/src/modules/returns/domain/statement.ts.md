---
source: src/modules/returns/domain/statement.ts
source_sha256: d0425211d5424b1b9a1f5c1ef330737913666f249782b2e1d64bbf81057aae32
context_sha256: 87247195e324de8778fdcc9ac09df22f001a7944344da7ce62df0e35fe907076
generated_at: 2026-12-14T12:35:47.298796+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/domain/statement.ts

## Purpose
Helpers for the day and channel a buyer stated a request or withdrawal, as staff enter them. A `datetime-local` field holds a local wall-clock string, while the API wants an ISO instant that is never in the future. This file converts in both directions and validates, so the three forms that ask for this share one implementation.

## Key elements
- `STATEMENT_CHANNELS`: the `StaffStatementChannel` enum values, in the order the select lists them.
- `toLocalInput(at)`: formats a `Date` as local `YYYY-MM-DDTHH:mm`, the form a `datetime-local` field holds.
- `localToIso(local)`: converts a field value to an ISO string. It returns `undefined` for an empty or unparseable value.
- `isStatedInTime(local, now = new Date())`: returns `true` only if the value is readable and not later than `now`.
- `isStatementChannel(value)`: type guard that narrows a select's string to `StaffStatementChannel`. It checks against a private set built from `STATEMENT_CHANNELS`.
- `two` and `CHANNEL_NAMES` are module-private helpers (zero-padding and the lookup set).

## Relationships
- Imports `StaffStatementChannel` from `src/modules/returns/domain/enums.ts`.
- Per the module doc, three forms share it. The neighbors `ReturnRequestForm.vue`, `RecordWithdrawalDialog.vue` and `CancelRemainderDialog.vue` are presumably those forms, and `StatedAtFields.vue` is the field component. The file itself doesn't say which neighbor uses which export.
- `src/modules/returns/tests/statement.spec.ts` is the spec for these helpers.

## Notes
- `localToIso` relies on `new Date(local)`, so a `datetime-local` string without a zone is read as local time. `toLocalInput` uses local getters, so the two are symmetric.
- `isStatedInTime` takes `now` as a parameter, which lets tests pin the current time.
- Invalid or empty input never throws. It yields `undefined` or `false`.
