---
source: src/modules/account/tests/two-factor-view.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T10:33:04.867673+00:00
=======
source_sha256: 43e7c0995c414088a39979574d22ec1e9bebf2dd6609c6affd626c7fc6f4b7b8
context_sha256: 413b3a9b7eaf813321683c7991b9c56f342f6b7332ace855de900601dbb5bad5
generated_at: 2026-12-19T06:17:27.991917+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/two-factor-view.spec.ts

## Purpose
<<<<<<< HEAD
Component-level test suite that mounts the real `ProfileTwoFactor.vue` (and its `TwoFactorEnroll.vue` child) to verify the "never park a secret in a store" rule. The TOTP secret and one-time backup codes must render from a component-local ref fed by the setup/confirm/regenerate response itself, never from `useAccountTwoFactorStore()`. That store is separately pinned as holding neither field by `two-factor-store.spec.ts`.

## Key elements
- **`wireModulesIntoCore()`**: called at module load to register the app's modules before mounting.
- **Mocks**:
  - `src/ui/dialog.ts`: `useDialogStore().confirm` always resolves `true`, so re-enroll and regenerate confirmations proceed without mounting `DialogHost.vue`.
  - `src/ui/composables/use-copy-to-clipboard.ts`, `src/infrastructure/http/download.ts` and `src/ui/composables/use-leave-guard.ts`: replaced with the hoisted spies `copySpy`, `saveSpy` and `guardSpy`. The leave guard is mocked because no router is mounted.
  - `src/infrastructure/http` (`index.ts`): `orvalMutator` is replaced by a fake that looks up a canned answer in the `responses` map, keyed `"METHOD /url"`. A value shaped `{ __reject: ... }` rejects with that plain object, simulating the API's reject envelope. Anything else resolves through `parseOrvalFixture(method, url, entry)`.
- **`responses`**: per-test mutable map of canned responses.
- **`ARMED_TOTP`**: fixture for a TOTP method that has an `enrolledAt`, the shape `GET /account/2fa` returns for an armed method.
- **`mountPanel(status)`**: creates a fresh Pinia and seeds `GET /account/2fa` with `status`. It also seeds `GET /account` via `accountView(...)`, because every 2FA write re-reads the profile. It mounts `ProfileTwoFactor` with the Vuetify and i18n plugins, attached to `document.body`.
- **`beforeEach`**: empties `document.body` and loads the `en` locale.
- **Test groups**:
  - *The TOTP secret*:
    - The secret from the setup response appears in `document.body`.
    - Confirming the first factor shows the backup codes from the confirm response. They are discarded after the user ticks "saved" and clicks continue.
  - *Regenerating backup codes*: the code-prompt dialog submits, and the fresh codes from `POST /account/2fa/backup-codes` are shown.
  - *Replacing an armed method*:
    - The replace button is labelled "Replace…", not a bare "Add".
    - A canceled replace leaves the app listed as armed.
    - An armed email method offers no Replace, since its code goes to the same address either way.
    - More tests follow, but only the three above are visible in the provided content.

## Relationships
- **`src/modules/account/components/ProfileTwoFactor.vue`**: the component under test, mounted via `mount`. Tests drive it through `data-test` selectors such as `two-factor-add-totp`, `two-factor-replace-totp`, `two-factor-enroll-*`, `backup-codes-*` and `two-factor-code-prompt-*`.
- **`src/infrastructure/http/index.ts`**: its `orvalMutator` export is mocked, so all API traffic is served from `responses`.
- **`tests/support/unit/wire-modules.ts`**: supplies `wireModulesIntoCore`.
- **`tests/support/unit/account-view.ts`**: supplies `accountView`, which builds the `GET /account` payload.
- **`tests/support/unit/orval-fixture-schema.ts`**: supplies `parseOrvalFixture`, which validates canned responses against the generated schema for that method and URL.
- **`tests/support/unit/fixtures.ts`**: supplies `aProblem`, imported in the visible portion.

## Notes
- Dialog content is teleported by Vuetify's `v-dialog`, so assertions query `document.body` rather than the wrapper. This is why the wrapper is attached to `document.body`. The same approach is used in `webhook-create-view.spec.ts`.
- Tests use chained `.then(flushPromises)` promise flows instead of `async/await`.
- Tests set `responses[...]` entries mid-flow, just before the action that triggers each call. They also overwrite `GET /account/2fa` before a confirm or regenerate so the refetch returns the updated status.
- `submitPromptCode` is called in the replace test but is not defined in the visible portion of the file.
=======
Vitest component spec that mounts the real `ProfileTwoFactor.vue` (and its child `TwoFactorEnroll.vue`) to verify that the TOTP secret and one-time backup codes are rendered from component-local state fed by the setup/confirm/regenerate responses. They must never come from `useAccountTwoFactorStore()`. Assertions read from `document.body`, because Vuetify's `v-dialog` teleports its content there.

## Key elements
- **`wireModulesIntoCore()`**: called at module load to register the modules.
- **Module mocks**:
  - `src/ui/dialog.ts`: `useDialogStore().confirm` always resolves `true`, so re-enroll and regenerate confirmations auto-accept without `DialogHost.vue`.
  - `src/ui/composables/use-copy-to-clipboard.ts`, `src/infrastructure/http/download.ts` and `src/ui/composables/use-leave-guard.ts`: replaced by the hoisted spies `copySpy`, `saveSpy` and `guardSpy`.
  - `src/infrastructure/http`: `orvalMutator` is a fake that looks up a canned answer in `responses` by `"METHOD /url"`.
- **`responses`**: a per-test map of canned answers. An entry shaped `{ __reject: ... }` rejects with that plain object, simulating the API's reject envelope. Any other entry resolves through `parseOrvalFixture(method, url, entry)`.
- **`ARMED_TOTP`**: a fixture for an enrolled TOTP method, with an `enrolledAt` value.
- **`mountPanel(status)`**: creates a fresh Pinia and seeds `responses` with `GET /account/2fa` (the given status) and `GET /account` (built with `accountView`). It mounts `ProfileTwoFactor` with the vuetify and i18n plugins, attached to `document.body`.
- **`beforeEach`**: empties `document.body` and loads the `en` locale.
- **Test groups**:
  - *The TOTP secret*: the secret shows up straight from the setup response. Confirming the first factor reveals the backup codes from the confirm response and discards them after the "saved" checkbox and Continue.
  - *Regenerating backup codes*: the fresh codes come from the regenerate response, after the code prompt is submitted.
  - *Replacing an armed method*: the button is labeled "Replace…", not a bare "Add". A canceled replace leaves the TOTP method armed. An armed email method gets no Replace button, since its code goes to the same address either way.
  - The visible content ends partway through the last test, so any further tests are not covered here.

## Relationships
- `src/modules/account/components/ProfileTwoFactor.vue`: the component under test. The spec drives it through `data-test` selectors.
- `src/infrastructure/http/index.ts`: its `orvalMutator` is mocked, so no real HTTP happens.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.
- `tests/support/unit/account-view.ts`: provides `accountView`, which builds the `GET /account` profile payload.
- `tests/support/unit/orval-fixture-schema.ts`: provides `parseOrvalFixture`, which validates canned responses against the API schema.
- `tests/support/unit/fixtures.ts`: provides `aProblem`.

## Notes
- The spec pairs with `two-factor-store.spec.ts`, which pins that the store holds neither the secret nor the backup codes.
- Tests are written as returned `flushPromises()` promise chains rather than `async/await`. Several of them click or dispatch events on elements found directly in `document.body`, since dialog content is teleported.
- The `@/infrastructure/http` mock must be written as a factory that reads `responses` lazily, because `responses` is reassigned in each `mountPanel` call.
>>>>>>> core
