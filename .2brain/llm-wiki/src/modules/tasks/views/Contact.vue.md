---
source: src/modules/tasks/views/Contact.vue
source_sha256: a6c602d07268873a8141459cee5b49b6966aab149c2c3b654b65fa802ae269c2
context_sha256: 7bd42d2250615cb9b7eaa6cf87fde95d76dac9507c5dcca3e001fcc09146fd6c
generated_at: 2026-12-14T13:03:52.078567+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/views/Contact.vue

## Purpose
The public contact form (`ContactPage`). It requires no login, so it serves visitors who cannot log in. Submissions go through the tasks store, and the admin reads them on the tasks page. The form is validated against a Zod schema, and a successful submit resets it in place.

## Key elements
- **Dual script blocks**: a plain `<script>` block sets `name: 'ContactPage'` for devtools and `<KeepAlive>`. The `<script setup>` block holds the logic.
- **`ContactForm`**: the form shape. Fields are `name`, `email`, `subject`, `message`, optional `category`, `reference`, and the honeypot `website`.
- **`categoryFromLink()` / `referenceFromLink()`**: pre-fill `category` and `reference` from the `?category=` and `?reference=` query params. An order page can link here this way.
  - Only values in the `TaskCategory` enum are accepted as a category.
  - A reference must be a string and is truncated to `referenceMax`.
- **`categoryOptions`**: a computed list of i18n-labelled `TaskCategory` choices, led by a "none" option.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`): provides `form`, `formErrors`, `showFormErrors`, `isSubmitting`, `handleSubmit`, `resetForm` and `applyServerErrors`.
  - It validates with `contactSchema`.
  - It revalidates when the locale changes.
  - On invalid input it shows a "fix errors" toast.
- **`submitForm()`**:
  - It clears any previous blocking error, then calls `submitContact` from the tasks store.
  - Empty optional fields are sent as `undefined`, and `reference` is trimmed.
  - The call passes `withAntibotToken(antibotToken.value)`.
  - On success it shows a toast that includes the typed email, then resets the form.
  - On failure, `applyServerErrors` maps server errors onto fields. Unmapped errors go to `reportSubmitError` and show in `InlineErrorAlert`.
- **`humanChecks` / `antibotToken`**: components from the `human-check` slot (`useSlot`) are rendered dynamically. Each one's `@solved` event stores the token. They attach unconditionally because `POST /tasks` is always guarded by a human-challenge gate.
- **`supportEmail`**: read from `publicConfig` after `loadConfig()`. When present, a `mailto:` fallback line is shown.
- **`privacyLink`**: from `localizedLinkIfRouted(router, 'StaticPrivacy')`. The privacy sentence and `RouterLink` render only when that route exists.
- **Template**: a `FormCard` wrapper with Vuetify inputs. Each has a `data-test` attribute, and the submit button uses `contact-submit`. Field errors for email, subject and message come from `fieldErrorProps`.

## Relationships
- `src/modules/tasks/store.ts`: `useTasksStore().submitContact` performs the submission.
- `src/modules/tasks/schemas.ts`: supplies `contactSchema` for validation and `referenceMax` for truncation and the input `maxlength`.
- `src/modules/tasks/enums.ts`: `TaskCategory` supplies the category options and validates the query param.
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file doesn't import it. `loadConfig` is documented as logging its own failures.
- `src/modules/tasks/tests/contact-view.spec.ts`: the test spec for this view, which the `data-test` hooks suggest.
- `src/modules/account/views/TwoFactorChallenge.vue` is a neighbor, but nothing in this file shows a direct interaction.
- Shared UI and infrastructure: `FormCard`, `InlineErrorAlert`, `useBlockingError`, `useSlot`, `withAntibotToken`, `loadConfig`/`publicConfig`, `localizedLinkIfRouted`, `fieldErrorProps`, and the toolkit's `useNotificationsStore`.

## Notes
- **Honeypot**: the `website` input is positioned off-screen (`left-[-9999px]`). It has `aria-hidden`, `tabindex="-1"` and `autocomplete="off"`. A real visitor never fills it, and a non-empty value makes the backend treat the message as spam. It is deliberately not `display:none` or `sr-only`.
- **Optional `site` module**: `site` is not a dependency of `tasks`, so the privacy link is resolved through the router. If the route is absent, the sentence is omitted.
- **Category and reference inputs**: `category` and `reference` have no field-error binding in the template.
- **ESLint suppressions**: they cover the `formElement` ref typing, the floating `loadConfig()` call, and the honeypot's restricted classes.
