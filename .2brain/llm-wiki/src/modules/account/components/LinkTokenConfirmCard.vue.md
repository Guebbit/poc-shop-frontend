---
source: src/modules/account/components/LinkTokenConfirmCard.vue
source_sha256: 2a5925576b31a9b0245894e94767339160d54c472a4278561e4b2396afe16469
context_sha256: 264fb70c6b630eb9a0078f2b68963aab70e91a48d4c41cbda7c37582270d0c7f
generated_at: 2026-12-14T10:08:46.202928+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/LinkTokenConfirmCard.vue

## Purpose
Shared card for "the link in your email is the credential" pages. It shows one token field, prefilled from the URL fragment, plus a submit button and an in-place error. The owning page supplies wording, `data-test` hooks, the store call that spends the token, and the success route. This component handles the rest: reading and scrubbing the fragment, validation, the success toast and the redirect. Submission is a button press, not an auto-fire on mount, so a mail scanner prefetching the URL can't spend the token.

## Key elements
- **Props**
  - `copy`: full translation keys, not a prefix. Required keys are `label`, `submit`, `tokenRequired` and `success`. Optional keys are `intro` and `warning`.
  - `testIds`: `data-test` hooks for the `token` field, the `submit` button and the `error` alert.
  - `spend(token)`: the store call that spends the token. Its rejection blocks the form in place.
  - `successRoute`: `'Home'` or `'Login'`. Use `Home` when the session survives the action and `Login` when the server ended it.
  - `destructive`: optional. Turns the submit button red (`error` colour) instead of `primary`.
- **Form state**: `useStructureFormValidation` from `@guebbit/vue-toolkit`.
  - The initial token comes from `readLinkToken(route)`.
  - The zod schema requires a non-empty token, with the message from `copy.tokenRequired`.
  - It revalidates when the locale changes.
  - An invalid submit toasts `generic.fix-errors`.
- **`useLinkTokenCleanup(route, router)`**: removes the `#token=` fragment from the URL so the token doesn't reach analytics or browser history.
- **`useBlockingError()`**: provides `spendError`, `spendErrorType`, `reportSpendError` and `clearSpendError` for the in-place error.
- **`submitForm`**:
  - Clears the previous error, then calls `handleSubmit`, which runs `spend(token)`.
  - On success it toasts `copy.success` and pushes `routerLinkI18n({ name: successRoute })`.
  - On failure it calls `applyServerErrors`, which maps the error to a field. If the error can't be mapped, `reportSpendError` shows it in the alert.
- **Template**: a `FormCard` (size `md`) with these slots:
  - `#before`: the optional warning alert and intro paragraph.
  - The default slot: a `v-text-field` bound to `form.token`, with errors from `fieldErrorProps`.
  - `#after-submit`: an `InlineErrorAlert`.
  - `#footer`: a pass-through `footer` slot for page-owned links, such as a back link.

## Relationships
- **`logger.ts`** is listed as a graph neighbour, but this file never imports or uses it.
- **Consumer views** — `AccountRestore.vue`, `EmailChangeConfirm.vue`, `EmailChangeUndo.vue`, `TwoFactorChallenge.vue` and `VerifyEmailConfirm.vue` are the account pages that use this card. Each supplies its own `copy`, `testIds`, `spend` and `successRoute`.
- **`src/modules/account/index.ts`** is the module entry that groups this component with the account module.
- **Internal dependencies**:
  - `FormCard`
  - `InlineErrorAlert`
  - `use-blocking-error`
  - `use-link-token`
  - `routerLinkI18n`
  - `fieldErrorProps`
  - the toolkit's notifications store

## Notes
- The `spend` rejection decides where an error shows. An error the server ties to a field appears on that field, and any other error appears in the in-place alert, not a toast.
- `.then(() => undefined)` discards the value from `router.push`. A failed navigation is left to the router's own `onError`.
- The component reads the route fragment once, when the form state is created.
- The `eslint-disable` comment on `formElement` works around TypeScript-ESLint not resolving the `FormCard` template ref type.
