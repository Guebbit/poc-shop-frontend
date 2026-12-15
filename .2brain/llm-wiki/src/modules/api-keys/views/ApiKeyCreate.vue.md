---
source: src/modules/api-keys/views/ApiKeyCreate.vue
source_sha256: b9df72da9d1c954a30f52edf06567de2d4616955822790ad9841813f3cd554fe
context_sha256: ebadc27a4f7197a159fcda18977cca7b880ed43054227d1fe94e09a235750f53
generated_at: 2026-12-14T10:46:33.354369+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/views/ApiKeyCreate.vue

## Purpose
Page for minting a new API credential. It renders a form (name, permissions, expiry) and, after a successful mint, shows the one-time secret in a reveal modal. There is no detail page to redirect to, so dismissing the modal returns to the keys list.

## Key elements
- **`export default { name: 'ApiKeyCreatePage' }`**: a separate `<script>` block that gives the SFC a stable name for devtools and `<KeepAlive>`.
- **`useStructureFormValidation`**: provides `form`, `formErrors`, `showFormErrors`, `isDirty`, `isSubmitting`, `handleSubmit`, `applyServerErrors` and `setFieldError`. It is validated against `apiKeyCreateSchema`. It revalidates on locale change and shows a `generic.fix-errors` toast when the form is invalid.
- **`latestExpiry`**: a computed value built from the store's `maxExpiresAt`. It converts the ISO date to local `datetime-local` format and is used as the picker's `max`. If `maxExpiresAt` is unset, the picker is unbounded and the server's 422 is the only guard.
- **`submitForm`**:
  - Clears the previous submit error, then calls `handleSubmit`.
  - Builds a `CreateApiKeyRequest`, converting `expiresAt` to a real ISO instant.
  - Calls `mintCredential`, and stores `created.secret` in `revealedSecret` if one is returned.
  - On failure, `permissionsRefused` reads `details.permissions` from the first API error. If any keys are named, it sets a per-key error on the `permissions` field. Otherwise it calls `applyServerErrors`, and anything unmapped is reported through `reportSubmitError`.
- **`revealedSecret`**: a local ref holding the secret only long enough to show the modal. It is never stored in the store.
- **`curlCommand`**: a computed `curl` command that calls `GET /locales` with the secret as a Bearer token, so the user can test the key. It is built from `readApiUrl()` and `location.origin`. It is empty when there is no secret.
- **`handleSecretDone`**: calls `markSaved()`, shows a success toast, clears the secret, and does a fire-and-forget `router.push({ name: 'ApiKeysList' })`. A navigation failure therefore cannot turn a completed mint into an error.
- **Template**:
  - `SecretRevealModal`, with a slot containing the curl command and a `CopyButton`.
  - `FormCard` containing a `v-text-field` for the name, a `v-combobox` (multiple, chips) for permissions, a `datetime-local` `v-text-field` for expiry, and an `InlineErrorAlert` for the blocking submit error.

## Relationships
- **`src/modules/api-keys/store.ts` (`useApiKeysStore`)**: supplies `mintCredential` and the `maxExpiresAt` ref.
- **`src/modules/api-keys/schemas.ts`**: supplies `apiKeyCreateSchema` for form validation.
- **`src/modules/api-keys/tests/api-key-create-view.spec.ts`**: covers this view.
- **`tests/cross-cutting/module-map.spec.ts`**: listed as a graph neighbor.
- **`src/infrastructure/utils/logger.ts`** and **`src/modules/account/views/TwoFactorChallenge.vue`**: graph neighbors, but this file does not visibly use either.
- Other collaborators that are not graph neighbors: `useSessionStore` and `useLeaveGuard` warn about unsaved changes when the user navigates away (the session's `isAuth` flag distinguishes a forced sign-out from a user choice). `useBlockingError` and `InlineErrorAlert` keep a failed submit's error in place on the form instead of in a toast. `getFirstApiError` and `readApiUrl` parse error details and resolve the API base URL. `FormCard`, `SecretRevealModal` and `CopyButton` are shared UI components, and the page reads `FormCard`'s exposed `formElement`.

## Notes
- The secret is deliberately kept out of the store, logs and URLs. The curl command is computed on demand and appears only in the reveal dialog.
- Navigating back to the list is the only exit from the modal (`Done`). There is no redirect to a detail page, unlike webhooks.
- A permission error set with `setFieldError` is a server-set error. It stays until the permissions value changes.
- The name, permissions and expiry fields use non-null assertions (`!`) on submit. The page relies on the schema to ensure they are present.
