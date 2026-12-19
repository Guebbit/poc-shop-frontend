---
source: src/modules/returns/components/StatedAtFields.vue
generated_at: 2026-12-19T11:42:02.815911+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/components/StatedAtFields.vue

## Purpose
A shared form-field group for the staff forms that act on behalf of a buyer. It collects when the buyer made their statement (a local date-time that can't be in the future) and, for a withdrawal, the channel they used. Sharing it keeps the fields reading and validating the same way across those forms.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'StatedAtFields'`. It gives the SFC a stable name for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **Props** (all optional):
  - `withChannel` shows the channel select.
  - `dateRequired` switches the date label and hint. When the date is optional, a persistent hint is shown.
  - `dateErrors` and `channelErrors` are passed to `fieldErrorProps(...)`, defaulting to `[]`.
- **Models**:
  - `requestedAt` (string, required) is the typed local date-time. Empty means "now" when the date is optional.
  - `statedVia` (string, default `''`) is the chosen channel.
- **`maxNow`**: a computed value, `toLocalInput(new Date())`, used as the `max` of the `datetime-local` field.
- **`channelOptions`**: a computed value that maps `STATEMENT_CHANNELS` to `{ value, title }`. The title comes from the i18n key `stated-at-fields.channel-<channel>`.
- **Template**: a flex-wrapped `div` (`data-test="stated-at-fields"`) containing:
  - a `v-text-field` of type `datetime-local` (`data-test="stated-at-date"`);
  - a `v-select` (`data-test="stated-at-channel"`) rendered only when `withChannel` is set.

## Relationships
- **`src/modules/returns/domain/statement.ts`**: provides `STATEMENT_CHANNELS` (the channel choices) and `toLocalInput` (formats the `max` value).
- **`CancelRemainderDialog.vue`, `RecordWithdrawalDialog.vue`, `ReturnRequestForm.vue`**: these are the staff forms that act for a buyer. The module comment says the three forms use this component. They bind `requestedAt` and `statedVia` and pass the error and flag props.
- **`src/modules/returns/index.ts`**: the module entry point, listed as a neighbor in the dependency graph. The file itself doesn't show how it uses this component.

## Notes
- The `max` value is computed once, when the component is set up, and it isn't a reactive clock. It is "now, to the minute" as of that moment. The module comment says the API refuses future times, so `max` mirrors that rule on the client.
- The date field's label and hint depend on `dateRequired`. For a withdrawal the date is required. Otherwise it may be left empty, and the hint explains that.
- `statedVia` has a default of `''`, so a parent can omit its binding when no channel is shown.
- Error props are built with `fieldErrorProps` from `@/ui/vuetify/field-error.ts`.
