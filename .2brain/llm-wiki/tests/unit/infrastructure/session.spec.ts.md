---
source: tests/unit/infrastructure/session.spec.ts
source_sha256: 6c8a518002c405c2b70c8dc2e419dcac090740ca02f274604b276144201be263
context_sha256: f3aee53747232d7c18eceecf33421717fe382c64e130385a84bab846c6f174f4
generated_at: 2026-12-19T12:21:58.965661+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/session.spec.ts

## Purpose
Vitest unit spec for the core session store in `src/infrastructure/session.ts`, which tracks who is signed in and what they may do. It doesn't test how a session is proven. That belongs to the registered credential, covered in `account`'s own specs. The spec uses a test credential instead.

## Key elements
- `VIEWER` is a sample customer viewer (`id: 'u1'`, role `customer`).
- `RULES` is a packed rule set. The tenant scope allows `read` on `Translation`, and the platform scope is empty.
- `beforeEach` installs a fresh Pinia with `setActivePinia(createPinia())`, so every test starts with a new store.
- **No credential registered:** setting a viewer alone leaves `hasSession` and `isAuth` false and `can(...)` false.
- **Credential holding a session:**
  - `isAuth` becomes true only once a viewer is set. `can('read', 'Translation')` is then true and `can('update', 'Translation')` is false.
  - `hasSession` follows a credential registered later. It flips to true after `signInForTest()` and back to false after `registerSessionCredential(undefined)`, with no new store.
  - `setViewer()` with no arguments clears the viewer and its rules together.
  - `signalExpired()` and `signalAbilitiesChanged()` bump `expiredSignal` and `abilitiesSignal` to 1. These are the two signals the shell watches.

## Relationships
- Imports `signInForTest` from `tests/support/unit/fake-session.ts`. It registers the test credential that makes the store report a held session.

## Notes
- `isAuth` means a held session and a known viewer, whichever module holds the session.
- Because the store is recreated for each test, a credential registered in one test could leak into the next. The spec doesn't reset it except in the test that calls `registerSessionCredential(undefined)`. The credential registry isn't visibly cleared in `beforeEach`, so check `fake-session.ts` for how that is handled.
