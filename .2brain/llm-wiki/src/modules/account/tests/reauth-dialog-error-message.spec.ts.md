---
source: src/modules/account/tests/reauth-dialog-error-message.spec.ts
source_sha256: b144d308ee234874bbe544c0341013cc92c50aebc19df2421a7201d8d138fad9
context_sha256: 09550ef469e0ff4697f2eda8d2aab01483e856e2ad0c72c1b3dd505acd4005ed
generated_at: 2026-12-19T11:14:58.829865+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/reauth-dialog-error-message.spec.ts

## Purpose
Regression tests for one branch of `ReauthDialog.vue`: which error message is shown after a failed re-authentication. The dialog used to show "wrong password" for every failure, including network drops and 5xx responses, which sent users to retype a password that was not the problem. These tests pin the current rule. Only a 422 is a wrong password, because the API keeps 401 for a dead session. Every other failure shows its own message.

The file is separate from `reauth-dialog.spec.ts`, which covers general open/submit/resolve/cancel behavior. This one needs a real `VDialog` and an identity `t`, and neither fits that file's stubbed mount and real locale.

## Key elements
- **`reauthMock`**: a `vi.fn()` standing in for the reauth store's `reauth`. It is reset in `beforeEach`.
- **`vi.mock('../stores/reauth.ts')`**: replaces the store with `reauthSendRetryAfter`, `reauthMethods` (resolves `['password']`) and `useReauthStore` (returns `reauth: reauthMock` and `reauthing: ref(false)`).
- **`vi.mock('vue-i18n')`**: keeps the real module but overrides `useI18n` so `t(key)` returns the key. Assertions then check which dictionary key was chosen, not its translated text.
- **`openDialog()`**: creates and activates a fresh Pinia. It calls `useReauthPromptStore().requestStepUp()` with the rejection swallowed, the way the step-up interceptor does. It then mounts `ReauthDialog` with `attachTo: document.body` and the Vuetify plugin.
- **`passwordInput()`**: queries `[data-test=reauth-dialog-password] input` on `document`. It throws if the form has not rendered yet.
- **`submitPassword(password)`**: waits for the input with `vi.waitFor`, sets its value, then triggers `submit` on the first `form` in the document.
- **`rejectsWith(envelope)`**: returns a function that rejects with a plain `{ status, message? }` object, matching the API's reject envelope. It is not an `Error`, so the ESLint `prefer-promise-reject-errors` rule is disabled on that line.
- **`afterEach`**: calls `document.body.replaceChildren()` so one test's teleported overlay does not leak into the next.

Test cases in `describe('ReauthDialog — a failed attempt')`:
- A 422 shows `reauth-dialog.error-wrong-password`.
- A 500 with `message: 'Server exploded'` shows that message and not the wrong-password key.
- A 401 with `message: 'Unauthorized'` shows that message and not the wrong-password key.
- After a 422, the password field is cleared (`value === ''`). The test title says "either way", but only the 422 path is exercised.

## Relationships
- Tests `src/modules/account/components/ReauthDialog.vue`, mounting the real component with a real Vuetify instance and a freshly created Pinia.

## Notes
- `v-dialog` teleports its content to a `.v-overlay-container` on `<body>`, so `wrapper.find()` cannot see it. All queries read `document` directly, and the mount needs `attachTo: document.body`.
- The dialog content mounts a tick after `mount()` returns, so tests must `await` via `vi.waitFor` before interacting.
- The assertions on the 500 and 401 cases use the rejection's literal `message`. Only the wrong-password case relies on the identity-`t` key.
