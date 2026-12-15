---
source: src/modules/webhooks/views/WebhookEdit.vue
source_sha256: 37930149b68001cae71dabdd06e6345b3a32266761832e42bb4d2e9ed44c290a
context_sha256: febdc802559837c0a97766685baa0c46b67647a4e865828207e552b97108d1ed
generated_at: 2026-12-14T13:20:12.518240+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/views/WebhookEdit.vue

## Purpose
Edit page for a webhook subscription. It loads the record by route `id` and shows a form for `url`, `description` and `eventTypes`. Secret-ring actions and the on/off switch are not here. They live on the detail page, so this form only edits plain fields.

## Key elements
- **Named script block**: exports `name: 'WebhookEditPage'`, because `<script setup>` can't declare a component name.
- **`id` prop**: the optional route param for the subscription id.
- **Store wiring**: takes `watchSubscription`, `updateSubscription`, `fetchEventCatalog` and `fetchSubscription` from `useWebhooksStore()`. Takes `currentSubscription`, `eventCatalog`, `loadingEventCatalog` and `loadingSubscriptions` via `storeToRefs`. The catalogue is fetched on mount.
- **`streamLocked`**: computed from `isStreamLocked(currentSubscription.eventTypes, eventCatalog)`. When true, the `url` and `eventTypes` fields are disabled and a hint is shown. A description-only save is still possible.
- **Form**: `useStructureFormValidation<WebhookEditForm>` with `webhookEditSchema`. It revalidates on locale change and toasts `generic.fix-errors` when invalid.
- **Hydration**: `activateAutoHydrate(holdWhileSubmitting(...))` fills the form from `currentSubscription` and doesn't overwrite it while a submit is in flight.
- **`useLeaveGuard(isDirty, () => session.isAuth)`**: warns before a dirty form is lost. `markSaved()` lifts the guard after a successful save.
- **`submitForm`**: clears the form error, then runs `handleSubmit`. The body is built with `toRequestBody('UpdateWebhookSubscriptionBody', …)`, so a cleared description becomes `null` instead of `''` (which would be a 422). It then calls `updateSubscription(id, body)`, calls `markSaved()` and shows a success toast. A missing `id` is a no-op.
- **Error handling**: `useBlockingError` gives `formError`, `reportFormError`, `warnFormError` and `clearFormError`. `useStaleRecord` handles a 412 response: it shows a warning and a "Reload latest" button that refetches with `forced: true`. Other errors go through `applyServerErrors`, and unmapped ones go to `reportFormError`.
- **`watchSubscription(() => id, { onError: useMissingRecord() })`**: selects and loads the record when the id changes. A missing or forbidden record leaves for the Error page.
- **`heroTitle` / `heroDescription`**: the hero shows the URL, falling back to the id and then the page title. The description is shown through `formatText`.
- **`asideFields`**: id, created and updated rows for the aside summary, using `formatDateTime`. `RecordAsideCard` and `DetailFieldRow` are imported, but the template that uses them is cut off in the provided content.
- **Template**: `ItemDetailLayout`, `ItemDetailHero`, `CardDetail`, a `<form>` with `v-text-field`/`v-select` inputs, submit and reset buttons, and `InlineErrorAlert`. The fields sit in a `<fieldset>` disabled while `loadingSubscriptions`. Test hooks use `data-test`: `webhook-url`, `webhook-description`, `webhook-event-types`, `webhook-edit-form-error` and `webhook-reload-latest`.

## Relationships
- `src/modules/webhooks/store.ts`: supplies the subscription state, event catalogue, loading flags and the fetch/update/watch actions.
- `src/modules/webhooks/schemas.ts`: `webhookEditSchema` validates the form.
- `src/modules/webhooks/domain/event-options.ts`: `eventOptionProps` renders the event select items, and `isStreamLocked` decides the field locking.
- `src/modules/webhooks/tests/webhook-edit-view.spec.ts`: the view's test spec.
- `src/infrastructure/utils/logger.ts` and `src/modules/account/views/TwoFactorChallenge.vue` are graph neighbors, but nothing in the visible content shows a direct interaction with them.

## Notes
- Errors are shown in place on the form, so they don't affect the detail page's separate blocked state for secret-ring and delete actions.
- The event catalogue is read with `void fetchEventCatalog()` on mount. The comment says failures land in the composable's error state, not as a rejection.
- Field errors appear only when `showFormErrors` is true, through `fieldErrorProps`.
