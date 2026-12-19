---
source: src/modules/account/tests/two-factor-view.spec.ts
source_sha256: 43e7c0995c414088a39979574d22ec1e9bebf2dd6609c6affd626c7fc6f4b7b8
context_sha256: 413b3a9b7eaf813321683c7991b9c56f342f6b7332ace855de900601dbb5bad5
generated_at: 2026-12-19T11:16:31.350592+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/two-factor-view.spec.ts

## Purpose
Vitest component spec that mounts the real `ProfileTwoFactor.vue` (and its `TwoFactorEnroll.vue` child) to verify that the TOTP secret and one-time backup codes render from component-local state fed by the setup/confirm/regenerate response. They must never come from `useAccountTwoFactorStore()`, which `two-factor-store.spec.ts` already pins as holding neither field. All assertions read from `document.body`, because Vuetify's `v-dialog` teleports its content there.

## Key elements
- **`wireModulesIntoCore()`**: called at module load to register the modules for the test.
- **Module mocks**:
  - `src/ui/dialog.ts`: `useDialogStore().confirm` always resolves `true`, so the re-enroll and regenerate confirmations auto-accept without `DialogHost.vue`.
  - `src/ui/composables/use-copy-to-clipboard.ts`: replaced by `copySpy`.
  - `src/infrastructure/http/download.ts`: `saveDownload` replaced by `saveSpy`.
  - `src/ui/composables/use-leave-guard.ts`: replaced by `guardSpy`, since no router is mounted.
  - The three spies come from `vi.hoisted`.
- **`responses` map and mocked `orvalMutator`**: each test sets canned answers keyed by `"METHOD /url"`. An entry shaped `{ __reject: … }` rejects with that plain-object envelope. Any other entry resolves through `parseOrvalFixture(method, url, entry)`.
- **`ARMED_TOTP`**: a method fixture with `enrolledAt`, in the shape `GET /account/2fa` returns.
- **`mountPanel(status)`**: creates a fresh Pinia and seeds `GET /account/2fa` with `status`. It also seeds `GET /account` with an `accountView(...)` for user `ada`. It mounts `ProfileTwoFactor` with the Vuetify and i18n plugins, attached to `document.body`.
- **`beforeEach`**: empties `document.body` and loads the `en` locale.
- **Test groups**:
  - *The TOTP secret*:
    - The secret from the setup response is shown.
    - Confirming the first factor reveals the backup codes from the confirm response. The enroll dialog closes, and the codes are discarded after ticking "saved" and clicking continue.
  - *Regenerating backup codes*: the codes from the regenerate response are shown after a code prompt is submitted.
  - *Replacing an armed method*:
    - The replace button names the method and does not read a bare "Add".
    - A canceled replace leaves the app still listed as armed.
    - An armed email method offers no Replace, because its code goes to the same address either way.
    - The last test is cut off in the visible content.

## Relationships
- `src/infrastructure/http/index.ts`: its `orvalMutator` is mocked wholesale, so no real HTTP is made.
- `src/modules/account/components/ProfileTwoFactor.vue`: the component under test.
- `tests/support/unit/wire-modules.ts`: supplies `wireModulesIntoCore`.
- `tests/support/unit/account-view.ts`: supplies `accountView`, which builds the `GET /account` payload.
- `tests/support/unit/orval-fixture-schema.ts`: supplies `parseOrvalFixture`, which validates canned responses against the API schema.
- `tests/support/unit/fixtures.ts`: supplies `aProblem`.

## Notes
- Tests chain `flushPromises()` through `.then` and return the promise. They do not use `async`/`await`.
- Dialog interactions go through `document.body.querySelector` on `data-test` attributes, not through the wrapper.
- The replace test calls `submitPromptCode('123456')`. Its definition is not in the visible portion of the file.
- The `responses` entries must match the API schema, since `parseOrvalFixture` validates them. Tests also re-assign `GET /account/2fa` before confirm and regenerate to simulate the refetch.
