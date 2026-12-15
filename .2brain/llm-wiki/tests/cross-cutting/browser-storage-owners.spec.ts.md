---
source: tests/cross-cutting/browser-storage-owners.spec.ts
source_sha256: 6fbce852b52e2f8009e548d3677d6f1d25652f42fa292f471e5a6010e62363c5
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:34:57.351964+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/browser-storage-owners.spec.ts

## Purpose
A cross-cutting Vitest spec (requires the `site` module) that checks the privacy page's storage table lists every cookie and storage key in `BROWSER_STORAGE_ITEMS` exactly once. The table is mounted with the slot contributions of all enabled modules, with analytics and crash reports on. A key no module owns would be missing from the page. A key two modules list would appear twice.

## Key elements
- **Single test** (`the privacy page storage table`): mounts `BrowserStorageTable` with `vuetify` and a fresh Pinia. It provides `SLOTS_KEY` with `collectModuleSlots(enabledModules)`.
- **`expected`**: the ids from `browserStorageFor({ analytics: true, faro: true })`.
- **`rendered()`**: reads `[data-test^="storage-row-"]` rows, strips the prefix and sorts the ids.
- **Assertions**:
  - `vi.waitFor` retries until the rendered ids equal the sorted expected ids. The contributions are lazy components, so their chunks must load first.
  - After `flushPromises`, the test asserts again that nothing was added or duplicated.
  - It also requires `expected.length > 10`, so the check isn't vacuous.
- **Mocks**:
  - `isAnalyticsConsentEnabled` returns `true`.
  - `readFaroConfig` returns a test URL.
  - `loadConfig` resolves `undefined` and `publicConfig` is `{ value: undefined }`. The session config and human-check provider are read on mount, and neither answers in the test.
  - `useI18n` returns the key as `t`.

## Relationships
The dependency graph lists no neighbors, so this spec has no tracked dependencies on other files. Its imports (the table component, the storage inventory, the kernel registry and slots, the module list and the Vuetify plugin) are not part of the graph.

## Notes
- The `// requires-module: site` header marks the test as dependent on the `site` module.
- Because it uses `enabledModules`, the test checks whichever modules are enabled. Adding a storage key without a module that lists it, or listing it from two modules, makes the test fail.
