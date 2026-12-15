---
source: src/modules/account/tests/reauth-dialog-viewer-change.spec.ts
source_sha256: 19657c13871ee0fea103b1b0dabbd8f48bdb78ccc3e70650dbec20d26bcdd675
context_sha256: 90fbb9afeae855ac41f77215b0a04ec927bc0f4bc532ec4af290110de8dff94e
generated_at: 2026-12-14T10:29:44.405268+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/reauth-dialog-viewer-change.spec.ts

## Purpose

A Vitest spec for `ReauthDialog.vue` covering a viewer change mid-reauth. A submits a proof, the viewer becomes B, B's own prompt opens and B starts typing, and only then A's answer arrives. The tests assert that A's late answer, whether success or a 422 refusal, neither shows a message in B's prompt nor clears what B typed.

## Key elements

- `reauthMock`: an untyped `vi.fn()` behind the mocked `@api` `reauth` call. Each test controls it with a deferred promise.
- `vi.mock('@api', ...)`: also stubs `getReauthMethods` (returns `password`) and `sendReauthCode` (returns `resendAfter: 0`).
- `vi.mock('vue-i18n', ...)`: an identity `t`, so assertions read dictionary keys instead of translated text.
- `A`, `B`: the two viewer fixtures (`id` and `email`).
- `passwordInput()`: returns the password `<input>` from the document, and throws if the form hasn't rendered yet.
- `submitPassword(password)`: waits for the input, sets its value, and submits the form.
- `withBTyping(answer)`: builds the scenario up to the point where A's answer is still pending. It does this by:
  - creating a fresh Pinia;
  - setting A as viewer and requesting a step-up;
  - mounting the dialog and submitting A's password;
  - switching the viewer to B and waiting for the prompt to close;
  - requesting a new step-up and typing `b-typed`.
- `afterAnswer()`: waits until `reauthing` is false, then flushes promises.
- `bsPrompt()`: snapshots whether the prompt is open, the typed value, and whether the page shows the raw `REAUTH_VIEWER_CHANGED` text or the `reauth-dialog.error-wrong-password` key.
- `UNTOUCHED`: the expected snapshot: open, `b-typed`, and no error text.
- Two tests in `describe('ReauthDialog — an answer for the person who left')`:
  - A's proof succeeds, resolved with a `ReauthResponse` contract fixture.
  - A's proof is refused, rejected with `{ status: 422 }`.

## Relationships

- `src/modules/account/components/ReauthDialog.vue`: the component under test, mounted with a real `VDialog` and the real Vuetify plugin.
- `src/modules/account/stores/reauth.ts`: the real `useReauthStore` is used on purpose. It is what refuses A's answer once B is the viewer, and the spec reads its `reauthing` flag to know when A's call has settled.
- `tests/support/unit/orval-fixture-schema.ts`: `contractResponse` builds the schema-valid `ReauthResponse` fixture for the success case.

## Notes

- Only `@api` is mocked, as in `reauth.spec.ts`. `reauth-dialog.spec.ts` mocks the store and so cannot cover this case. The real `VDialog` and identity `t` follow `reauth-dialog-error-message.spec.ts`.
- The tests return promise chains rather than using `async`/`await`.
- The dialog is mounted with `attachTo: document.body`, so `afterEach` clears the body with `replaceChildren()`. `beforeEach` resets the mock.
- The step-up requests have `.catch(() => undefined)` attached, so a rejected prompt promise doesn't cause an unhandled rejection.
