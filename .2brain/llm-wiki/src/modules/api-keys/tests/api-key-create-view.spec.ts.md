---
source: src/modules/api-keys/tests/api-key-create-view.spec.ts
source_sha256: 6d19d3b8a84882286f16820f0292bd8b0057b326f470ed0e3ba88cc834cfda9a
context_sha256: 1663681c1b05a64fe1eb496afb5e1500ebfa144dc5f775298d0ef55fedb528b9
generated_at: 2026-12-14T10:44:35.407187+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/tests/api-key-create-view.spec.ts

## Purpose
Vitest spec that mounts the real `ApiKeyCreate` page and checks two behaviors: how a backend refusal of unheld permissions (422) is shown on the permissions field, and how the curl line in the secret-reveal dialog appears and disappears. The store's `mintCredential` is spied to control the outcome.

## Key elements
- `wireModulesIntoCore()`: called at load time to wire the enabled modules into the core app.
- `router`: a memory-history router built from `collectModuleRoutes(enabledModules)` under `/:locale`, so the page can link back to the list.
- `REFUSED` / `REFUSED_MESSAGE`: the refused permission key (`read:ObservabilitySnapshot`) and the expected text `Cannot be given to this key: <key>`.
- `mountPage()`: spies `mintCredential` to reject with `aProblem(422, …)`, whose `details.permissions` lists `REFUSED`, then mounts `ApiKeyCreate` with the router, vuetify and i18n plugins and a stubbed `RouterLink`.
- `submitRefused(wrapper)`: fills name, permissions (via `VCombobox`) and expiry, submits the form, then flushes promises.
- `permissionsField(wrapper)`: returns the `[data-test=api-key-permissions]` element.
- `mountMinting()`: spies `mintCredential` to resolve a key containing `SECRET` (`sk_a1b2c3d4_thesecret`). It also stubs `VDialog` as a pass-through, because the real dialog teleports to `document.body`.
- `mint(wrapper)`: fills and submits the form so the reveal dialog opens.
- Test group "a refused permission":
  - The refused key is named on the permissions field.
  - The refusal persists while another field (name) is edited.
  - The refusal clears when the permissions are changed.
- Test group "the curl line in the reveal dialog":
  - The line is exactly `curl -i -H "Authorization: Bearer <SECRET>" <API_URL>locales`, and the secret appears once. This uses `__APP_CONFIG.API_URL` set to `https://api.example.test/`.
  - Without `__APP_CONFIG`, the line uses `location.origin`.
  - After the "saved" checkbox is ticked and Continue is clicked, the curl line is gone and the secret is no longer in the HTML.

## Relationships
- `src/modules/api-keys/views/ApiKeyCreate.vue`: the component under test, found through `data-test` hooks (`api-key-name`, `api-key-expires-at`, `api-key-permissions`, `api-key-curl`, `secret-reveal-*`).
- `src/modules/api-keys/store.ts`: `useApiKeysStore().mintCredential` is spied before mount. A fresh Pinia is set in each `beforeEach`.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.
- `tests/support/unit/fixtures.ts`: provides `aProblem`, which builds the 422 error.
- Also uses `@/i18n` (`loadLocale('en')`), `@/ui/vuetify`, `@/kernel/registry` and `@/modules`.

## Notes
- The mint spy must be installed before mounting.
- `afterEach` deletes `globalThis.__APP_CONFIG` so the API URL override does not leak between tests.
- Tests return promise chains rather than using `async`/`await`.
