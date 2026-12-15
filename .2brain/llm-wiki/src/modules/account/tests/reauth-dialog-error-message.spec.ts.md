---
source: src/modules/account/tests/reauth-dialog-error-message.spec.ts
generated_at: 2026-12-14T10:29:28.469156+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/reauth-dialog-error-message.spec.ts

## Purpose
A Vitest spec that pins one branch of `ReauthDialog.vue`: which error message is shown after a failed re-authentication. Previously every failure showed "wrong password", so a network drop or 5xx sent users to retype a password that wasn't the problem. Only a 422 means wrong password (401 is reserved for a dead session); anything else shows the failure's own message.

It is separate from `reauth-dialog.spec.ts` (general open/submit/resolve/cancel coverage) because it needs a real, unstubbed `VDialog` and an identity `t`, which don't mix with that file's stubbed mount and real locale.

## Key elements
- `reauthMock` — `vi.fn()` standing in for the reauth store's `reauth`; reset in `beforeEach`.
- `vi.mock('../stores/reauth.ts')` — replaces the store module (`src/modules/account/stores/reauth.ts`) with `reauthSendRetryAfter`, `reauthMethods` (resolves `['password']`) and `useReauthStore` (returns `reauth: reauthMock` and `reauthing: ref(false)`).
- `vi.mock('vue-i18n')` — keeps the real module but overrides `useI18n` with `t: key => key`, so assertions check dictionary keys, not translated text.
- `openDialog()` — creates and activates a fresh Pinia, calls `useReauthPromptStore().requestStepUp()` (rejection swallowed), then mounts `ReauthDialog` with `attachTo: document.body` and the `vuetify` plugin.
- `passwordInput()` — queries `[data-test=reauth-dialog-password] input` in `document`; throws if the form isn't rendered yet.
- `submitPassword(password)` — waits (`vi.waitFor`) for the input, sets its value, then triggers `submit` on the first `form` in `document`.
- `rejectsWith(envelope)` — returns a function that rejects with a plain `{ status, message? }` object, mimicking the API's reject envelope (not an `Error`).
- `afterEach` — `document.body.replaceChildren()` so one test's overlay doesn't leak into the next.
- Test cases:
  - 422 shows `reauth-dialog.error-wrong-password`.
  - 500 with `message: 'Server exploded'` shows that message and not the wrong-password key.
  - 401 with `message: 'Unauthorized'` shows that message and not the wrong-password key.
  - After a 422 failure, the password field is cleared.

## Relationships
- Mounts and exercises `src/modules/account/components/ReauthDialog.vue`, the only graph neighbor.
- Also imports the real `useReauthPromptStore` (to open the dialog), mocks the reauth store module, and uses the app's `vuetify` plugin instance; these are not graph neighbors.

## Notes
- `v-dialog` teleports content to a `.v-overlay-container` on `<body>`, so `wrapper.find()` can't see it. All queries read `document` directly, and `attachTo: document.body` is required.
- `v-dialog` mounts its content a tick after `mount()`, hence the `vi.waitFor` before interacting.
- The password-clearing test asserts only a substring (`error-wrong-password`), and the clearing is described as happening "either way", but only the 422 case is tested.
- The `prefer-promise-reject-errors` ESLint rule is disabled deliberately in `rejectsWith`, since the envelope is a plain object.
