---
source: src/modules/returns/components/StatedAtFields.vue
generated_at: 2026-12-14T12:35:08.845971+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/components/StatedAtFields.vue

## Purpose
A shared form-field pair used by staff forms that act on behalf of a buyer. It captures when the buyer made their statement (a `datetime-local` input capped at the current minute, since the API refuses future dates) and, for withdrawals, the channel they used. Sharing it keeps the fields reading and validating the same way across the three forms.

## Key elements
- **Named script block** – a plain `<script>` exports `{ name: 'StatedAtFields' }`, because `<script setup>` cannot declare a component name. This gives devtools and `<KeepAlive>` a stable name.
- **Props**
  - `withChannel`: shows the channel select, which only a withdrawal needs.
  - `dateRequired`: switches between the required label and the optional label with a persistent hint.
  - `dateErrors` and `channelErrors`: lists of error messages for each field.
- **Models**
  - `requestedAt` (string, required): the typed local date-time. Empty means "now" when the date is optional.
  - `statedVia` (string, defaults to `''`): the chosen channel.
- **`maxNow`**: a computed value, `toLocalInput(new Date())`, used as the date input's `max`.
- **`channelOptions`**: a computed list built from `STATEMENT_CHANNELS`. Each item is `{ value, title }`, with the title from the i18n key `stated-at-fields.channel-<channel>`.
- **Template**: a flex-wrap `div` (`data-test="stated-at-fields"`) holding a `v-text-field` (`stated-at-date`) and, when `withChannel` is set, a `v-select` (`stated-at-channel`). Errors are bound through `fieldErrorProps(...)`, imported via the `@/ui/vuetify/field-error.ts` alias (`src/ui/vuetify/field-error.ts`).

## Relationships
- **`src/modules/returns/domain/statement.ts`**: supplies `STATEMENT_CHANNELS` (the select options) and `toLocalInput` (formats the `max` value).
- **`CancelRemainderDialog.vue`, `RecordWithdrawalDialog.vue`, `ReturnRequestForm.vue`**: these are listed as graph neighbors and fit the "three staff forms that act for a buyer" described in the file's doc comment. This file doesn't import them.
- **`src/modules/returns/index.ts`**: listed as a graph neighbor. This file doesn't reference it.

## Notes
- `maxNow` is a computed with no reactive dependency (`new Date()` is not reactive). It is evaluated once and is not refreshed as time passes, so `max` can lag behind the real current time while the form stays open.
- Error display relies on `hide-details="auto"` together with `fieldErrorProps`.
- The channel select is only rendered when `withChannel` is true. `statedVia` is not cleared when it is hidden.
- All labels, hints and channel titles come from `stated-at-fields.*` i18n keys.
