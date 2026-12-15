---
source: src/modules/webhooks/views/WebhookCreate.vue
source_sha256: c61e730297a392fb750f39e3495f2bdca211323c009299cdfd3082f4ed95c224
context_sha256: e58374d5ddbef32237da6ff34a041092011bfc24334470d41aa40aa96d1d0293
generated_at: 2026-12-14T13:19:33.113317+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/views/WebhookCreate.vue

## Purpose
Page for creating a webhook subscription. It renders a form (URL, description, event types), validates it, and calls the store to create the subscription. On success, the one-time secret is shown in a reveal modal. The visitor reaches the new subscription's detail page only after dismissing the modal.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'WebhookCreatePage'`. `<script setup>` can't declare a name itself, so this gives devtools and `<KeepAlive>` a stable one.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`): provides `form`, `formErrors`, `showFormErrors`, `isDirty`, `isSubmitting`, `handleSubmit` and `applyServerErrors`.
  - It is validated against `webhookCreateSchema`.
  - It revalidates when `locale` changes.
  - `onInvalid` shows a `generic.fix-errors` toast.
  - `formElement` is a getter that reads `card.value?.formElement` from the `FormCard` ref.
- **`onMounted(fetchEventCatalog)`**: loads the event catalogue. `eventCatalog` and `loadingEventCatalog` come from `storeToRefs(useWebhooksStore())`.
- **`useLeaveGuard(isDirty, () => session.isAuth)`**: warns before a half-filled form is lost on navigation. `markSaved` lifts the warning. The session getter lets the guard distinguish a forced sign-out from a choice to leave.
- **`createdSubscriptionId` / `revealedSecret`**: local refs holding the new id and secret. The secret is never stored in the store.
- **`useBlockingError`**: provides `submitError`, `reportSubmitError` and `clearSubmitError`. A failed create blocks the form in place via `InlineErrorAlert` instead of using a toast.
- **`submitForm`**:
  1. Clears the submit error.
  2. Runs `handleSubmit`, which builds the body with `toRequestBody('CreateWebhookSubscriptionBody', …)`.
  3. Calls `createSubscription`.
  4. If the response has a `secret`, stores the id and secret, which opens the modal.
  5. On error, calls `applyServerErrors`, and `onUnmapped` reports any error that doesn't map to a field.
- **`handleSecretDone`**: runs when the modal emits `done`. It calls `markSaved`, shows a `webhook-create-page.success-create` toast, clears the secret, and pushes the `WebhookTarget` route with the new id. The push is fire-and-forget, so a navigation failure doesn't turn a successful create into an error.
- **Template**:
  - `SecretRevealModal`.
  - `FormCard`, with a back link to `WebhooksList`.
  - A `v-text-field` for `url`, one for `description`, and a multiple, chip-style `v-select` for `eventTypes`.
  - `InlineErrorAlert`.
  - Field errors are bound via `fieldErrorProps`, and only when `showErrors` is true.
  - Test hooks: `data-test="webhook-url"`, `webhook-description`, `webhook-event-types` and `webhook-create-error`.

## Relationships
- `src/modules/webhooks/store.ts`: supplies `createSubscription`, `fetchEventCatalog`, `eventCatalog` and `loadingEventCatalog`. The store never caches the secret.
- `src/modules/webhooks/schemas.ts`: supplies `webhookCreateSchema`, used for form validation.
- `src/modules/webhooks/domain/event-options.ts`: supplies `eventOptionProps`, passed as `:item-props` on the event type select.
- `src/infrastructure/utils/logger.ts`: listed as a graph neighbor, but this file doesn't reference it directly.
- `src/modules/account/views/TwoFactorChallenge.vue`: listed as a graph neighbor, but this file doesn't reference it directly.
- `src/modules/webhooks/tests/webhook-create-view.spec.ts`: the spec for this view. The `data-test` attributes are likely its selectors.
- Shared UI and infrastructure used here: `FormCard`, `SecretRevealModal`, `InlineErrorAlert`, `useLeaveGuard`, `useBlockingError`, `toRequestBody`, `useSessionStore`, `routerLinkI18n` and `fieldErrorProps`.

## Notes
- The create schema is not nullable. `description` is omitted when empty, because creating has nothing to clear.
- If the response has no `secret`, `submitForm` returns without opening the modal or navigating.
- `FormCard` must expose `formElement` through `defineExpose`. An ESLint disable comment covers the template-ref typing limitation.
- The `onMounted` fetch relies on the store composable to put errors into its own error state, which is why floating-promise linting is suppressed.
