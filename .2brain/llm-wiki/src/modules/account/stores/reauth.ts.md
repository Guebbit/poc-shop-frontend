---
source: src/modules/account/stores/reauth.ts
source_sha256: 25d5bb236a31cd6a7cc1c8b9f9238fb4f18b307d1463a584ee1f304ee49a8349
context_sha256: 3bde8ce399236f90ad351c178c70da3e702bcb6a8b3f6759d7559aef92c650a4
generated_at: 2026-12-14T10:17:22.916423+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/stores/reauth.ts

## Purpose
Implements the "step-up" re-proof flow: the prompt that asks an already signed-in visitor to prove who they are again. It holds the dialog's own loading state and its single write (`reauth`), plus two stateless API wrappers that feed the dialog. On success it renews the session via `useCredentialStore().adoptSession`. The shell renders the prompt on every page through the `app-dialogs` slot.

## Key elements
- `reauthSendRetryAfter(error)`: reads the remaining wait in seconds off a 429 from the code-send endpoint (`ERROR_CODES.TWO_FACTOR_RESEND_TOO_SOON`) via `getRetryAfter`. Returns `undefined` if the error is not that refusal.
- `reauthMethods()`: asks the server which methods the account can use to answer the prompt, in the order to offer them. Resolves to a `ReauthMethod[]`, empty if the account has no password and mail cannot be delivered.
- `sendReauthCode()`: mails the step-up code (channel `'email'`, the only one offered). Only an account with no password may ask. Resolves to the server's resend cooldown in seconds.
- `useReauthStore` (Pinia store `'reauth'`), exposing:
  - `reauthing`: ref that is true while a re-proof is in flight. It is separate from login or signup spinners.
  - `reauth(proof: ReauthRequest)`: calls the API with a password or mailed-code body. It then adopts the re-minted session into the credential store.

## Relationships
- `src/modules/account/stores/credential.ts`: `reauth` calls `useCredentialStore().adoptSession(data)` to store the fresh session. No other state is shared with that store.
- `src/modules/account/components/ReauthDialog.vue`: the dialog that consumes this store and the helper functions.
- `src/modules/account/index.ts` (account module): neighbor in the module graph; this file's exports are presumably surfaced through it, though that is not visible here.
- `src/modules/account/tests/reauth-dialog-viewer-change.spec.ts`: covers the viewer-change case, where `reauth` rejects with `REAUTH_VIEWER_CHANGED`.

## Notes
- The viewer's id is read from `useSessionStore().viewer?.id` before the request and again when the answer arrives. If it differs (another person, or nobody), `reauth` throws `Error('REAUTH_VIEWER_CHANGED')` and does not adopt the token.
- The browser stores the response's cookies before any script runs. A person who left meanwhile can therefore still leave the HttpOnly cookie under the next viewer, and only the server can refuse that. The viewer check does not prevent it.
- A rejection carries the API's error. A 422 means a wrong password or code. The API keeps 401 for "your session is gone".
- `reauthing` is reset in `.finally`, on both success and failure.
- `reauthMethods` and `sendReauthCode` are plain exported functions, not store actions, and hold no state.
- Counting down the cooldown returned by `sendReauthCode` means the endpoint's 429 is never met.
- The API calls, error code and `getRetryAfter` come from `@api`, `@api/error-codes` and the HTTP envelope helper.
